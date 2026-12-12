-- Run once in a new Supabase project. All changes commit together.
begin;
create table public.users (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  auth_user_id uuid not null unique references auth.users(id) on delete cascade,
  name text not null, email text not null, phone text, address jsonb,
  role text not null default 'user' check (role in ('user','vendor','admin'))
);
create function public.create_user_profile() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.users(auth_user_id,name,email,phone)
  values(new.id,coalesce(new.raw_user_meta_data->>'name',split_part(new.email,'@',1)),new.email,new.raw_user_meta_data->>'phone');
  return new;
end $$;
revoke all on function public.create_user_profile() from public, anon, authenticated;
create trigger on_signup after insert on auth.users for each row execute function public.create_user_profile();

create schema if not exists private;
grant usage on schema private to authenticated;
create function private.my_role() returns text language sql stable security definer set search_path = '' as $$
  select role from public.users where auth_user_id = (select auth.uid())
$$;
revoke all on function private.my_role() from public,anon;
grant execute on function private.my_role() to authenticated;

create table public.category (
  id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
  name text not null unique check(length(trim(name)) > 0), image text,
  auth_user_id uuid default auth.uid() references public.users(auth_user_id) on delete set null
);
create table public.products (
  id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
  name text not null, price numeric(12,2) not null check(price > 0),
  category text not null references public.category(name) on update cascade, "isPublished" boolean not null default false,
  image text, auth_user_id uuid references public.users(auth_user_id) on delete set null,
  tags text[] not null default '{}', description text not null default '', stock integer not null default 10 check(stock >= 0),
  old_price numeric(12,2), featured boolean not null default false,
  brand text not null default 'Clicon', sku text not null unique default gen_random_uuid()::text
);
create table public.orders (
  id uuid primary key, created_at timestamptz not null default now(),
  user_id uuid not null references auth.users(id), items jsonb not null, shipping jsonb not null,
  total numeric(14,2) not null, status text not null default 'placed' check(status in ('placed','packing','shipped','delivered'))
);
create index orders_by_customer on public.orders(user_id,created_at desc);

alter table public.users enable row level security;
alter table public.category enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
revoke all on public.users, public.category, public.products, public.orders from public, anon, authenticated;
grant select, update(name,phone,role,address) on public.users to authenticated;
create policy read_profile on public.users for select to authenticated using (auth_user_id=auth.uid() or private.my_role()='admin');
create policy update_profile on public.users for update to authenticated using (auth_user_id=auth.uid() or private.my_role()='admin')
with check ((auth_user_id=auth.uid() and role=private.my_role()) or private.my_role()='admin');

grant select on public.products,public.category to anon,authenticated;
grant insert on public.category to authenticated;
create policy list_categories on public.category for select using(true);
create policy add_category on public.category for insert to authenticated with check(private.my_role()='admin');
grant insert,update,delete on public.products to authenticated;
create policy shop_products on public.products for select using("isPublished");
create policy staff_products on public.products for select to authenticated using(private.my_role()='admin' or (private.my_role()='vendor' and auth_user_id=auth.uid()));
create policy add_product on public.products for insert to authenticated with check(auth_user_id=auth.uid() and private.my_role() in ('admin','vendor') and not "isPublished");
create policy edit_product on public.products for update to authenticated using(private.my_role()='admin' or (private.my_role()='vendor' and auth_user_id=auth.uid() and not "isPublished"))
with check(private.my_role()='admin' or (private.my_role()='vendor' and auth_user_id=auth.uid() and not "isPublished"));
create policy remove_product on public.products for delete to authenticated using(private.my_role()='admin' or (private.my_role()='vendor' and auth_user_id=auth.uid() and not "isPublished"));

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('product-image','product-image',true,5242880,array['image/jpeg','image/png','image/webp']);
create policy upload_product_image on storage.objects for insert to authenticated
with check(bucket_id='product-image' and private.my_role() in ('admin','vendor'));
create policy read_staff_images on storage.objects for select to authenticated using(bucket_id='product-image' and (owner_id=auth.uid()::text or private.my_role()='admin'));
create policy remove_product_image on storage.objects for delete to authenticated using(bucket_id='product-image' and (owner_id=auth.uid()::text or private.my_role()='admin'));

grant select,update(status) on public.orders to authenticated;
create policy read_orders on public.orders for select to authenticated using(user_id=auth.uid() or private.my_role()='admin');
create policy manage_orders on public.orders for update to authenticated using(private.my_role()='admin') with check(private.my_role()='admin');

-- A single transaction locks the ordered products, calculates actual prices and decrements stock.
create function public.place_order(order_id uuid, requested_items jsonb, address jsonb)
returns public.orders language plpgsql security definer set search_path='' as $$
declare
  customer uuid := auth.uid();
  saved public.orders;
  line record;
  product public.products;
  snapshot jsonb := '[]';
  amount numeric := 0;
begin
  if customer is null then raise exception 'Please sign in'; end if;
  perform pg_advisory_xact_lock(hashtextextended(order_id::text, 0));
  select * into saved from public.orders where id=order_id and user_id=customer;
  if found then return saved; end if;
  if jsonb_typeof(requested_items) is distinct from 'array' or jsonb_array_length(requested_items) not between 1 and 100 then
    raise exception 'Invalid cart';
  end if;
  if exists(select 1 from unnest(array['name','street','city','region','postal_code','country','phone','email']) as k where nullif(trim(address->>k),'') is null) then
    raise exception 'Complete the shipping address';
  end if;
  for line in select * from jsonb_to_recordset(requested_items) as x(id uuid,quantity int) order by id loop
    select * into product from public.products where id=line.id and "isPublished" for update;
    if not found or line.quantity is null or line.quantity < 1 or line.quantity > product.stock then raise exception 'An item is unavailable in this quantity'; end if;
    update public.products set stock=stock-line.quantity where id=product.id;
    amount := amount + product.price * line.quantity;
    snapshot := snapshot || jsonb_build_object('id',product.id,'title',product.name,'price',product.price,'quantity',line.quantity);
  end loop;
  insert into public.orders(id,user_id,items,shipping,total) values(order_id,customer,snapshot,address,amount) returning * into saved;
  return saved;
end $$;
revoke all on function public.place_order(uuid,jsonb,jsonb) from public,anon;
grant execute on function public.place_order(uuid,jsonb,jsonb) to authenticated;

create table public.reviews (
  id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
  product_id uuid not null references public.products(id) on delete cascade,
  user_id uuid not null references auth.users(id), rating int not null check(rating between 1 and 5),
  body text not null check(length(trim(body)) between 1 and 600), unique(product_id,user_id)
);
alter table public.reviews enable row level security;
revoke all on public.reviews from public,anon,authenticated;
grant select(id,created_at,product_id,rating,body) on public.reviews to anon,authenticated;
grant insert(product_id,user_id,rating,body) on public.reviews to authenticated;
create policy read_reviews on public.reviews for select using(true);
create policy purchased_reviews on public.reviews for insert to authenticated with check(user_id=auth.uid() and exists(
  select 1 from public.orders o where o.user_id=auth.uid() and o.items @> jsonb_build_array(jsonb_build_object('id',product_id))
));
create table public.support_requests (
  id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
  user_id uuid not null default auth.uid() references auth.users(id), question text not null check(length(trim(question)) between 1 and 1000),
  reply text check(length(reply)<=2000)
);
alter table public.support_requests enable row level security;
revoke all on public.support_requests from public,anon,authenticated;
grant select,insert(question),update(reply) on public.support_requests to authenticated;
create policy ask_support on public.support_requests for insert to authenticated with check(user_id=auth.uid());
create policy read_support on public.support_requests for select to authenticated using(user_id=auth.uid() or private.my_role()='admin');
create policy answer_support on public.support_requests for update to authenticated using(private.my_role()='admin');
create table public.newsletter (email text primary key check(length(email)<=254 and email like '%_@_%._%'));
alter table public.newsletter enable row level security;
revoke all on public.newsletter from public,anon,authenticated;
create function public.subscribe_newsletter(address text) returns void language sql security definer set search_path='' as $$
  insert into public.newsletter(email) values(lower(trim(address))) on conflict do nothing
$$;
grant execute on function public.subscribe_newsletter(text) to anon,authenticated;
commit;
