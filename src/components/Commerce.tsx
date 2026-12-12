/* eslint-disable @next/next/no-img-element -- Product images live in public/images. */
"use client";

import { ProductReviews } from "./ProductReviews";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Check,
  CheckCircle2,
  CreditCard,
  Package,
  Truck,
  X,
} from "lucide-react";
import { Suspense, useEffect, type FormEvent } from "react";
import { toast } from "sonner";
import { Action } from "@/components/Action";
import { Breadcrumb } from "@/components/Breadcrumb";
import { MissingPage } from "@/components/MissingPage";
import { Panel } from "@/components/Panel";
import {
  AddToCart,
  CatalogMessage,
  Price,
  ProductGrid,
  WishlistButton,
} from "@/components/ProductGrid";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/native-select";
import { formatPrice, type Product } from "@/data";
import { container } from "@/lib/classes";
import { getErrorMessage } from "@/service/helper/global.helper";
import {
  orderLink,
  orderStatuses,
  type ShippingAddress,
} from "@/service/helper/order.function";
import { useCatalog } from "@/store/useCatalogStore";
import { useSearch, useShopping } from "@/store/useShoppingStore";
import useAuthStore from "@/store/useAuthStore";
import useOrdersStore from "@/store/useOrdersStore";

export function ShopPage() {
  return (
    <Suspense fallback={<p className={`${container} py-10`}>Loading shop…</p>}>
      <Shop />
    </Suspense>
  );
}

function Shop() {
  const { products, categories, status } = useCatalog();
  const search = useSearch((state) => state.search);
  const setSearch = useSearch((state) => state.setSearch);
  const router = useRouter();
  const params = useSearchParams();
  const query = params.get("q") ?? "";
  const category = params.get("category") ?? "";
  const sort = params.get("sort") ?? "newest";
  const budget = params.get("budget") ?? "";
  const brand = params.get("brand") ?? "";
  const brands = [...new Set(products.map((product) => product.brand))].sort();
  const searchTerm = query.toLowerCase();

  useEffect(() => {
    setSearch(query);
  }, [query, setSearch]);

  function updateFilter(name: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(name, value);
    else next.delete(name);
    router.replace(next.size ? `/products?${next}` : "/products", {
      scroll: false,
    });
  }

  const results = products.filter((product) => {
    if (category && product.category_id !== category) return false;
    if (product.rating < Number(params.get("rating") ?? 0)) return false;
    if (budget && product.price > Number(budget)) return false;
    if (brand && product.brand !== brand) return false;
    const categoryName =
      categories.find(({ id }) => id === product.category_id)?.name ?? "";
    return `${product.title} ${product.brand} ${product.sku} ${product.tags.join(" ")} ${categoryName}`
      .toLowerCase()
      .includes(searchTerm);
  });
  if (sort === "price-low") results.sort((a, b) => a.price - b.price);
  if (sort === "price-high") results.sort((a, b) => b.price - a.price);
  if (sort === "name") results.sort((a, b) => a.title.localeCompare(b.title));

  return (
    <main>
      <Breadcrumb items={["Shop"]} />
      <div className={`${container} grid gap-8 py-10 md:grid-cols-[225px_1fr]`}>
        <aside
          aria-label="Product filters"
          className="grid content-start gap-6"
        >
          <fieldset className="space-y-2 border-b border-[#e4e7e9] dark:border-border pb-5">
            <legend className="mb-3 text-sm font-bold uppercase">
              Category
            </legend>
            {[{ id: "", name: "All categories" }, ...categories].map(
              ({ id, name }) => (
                <label key={id} className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="category"
                    checked={category === id}
                    onChange={() => updateFilter("category", id)}
                    className="size-4 accent-[#fa8232]"
                  />
                  {name}
                </label>
              ),
            )}
          </fieldset>
          <label className="grid gap-2 border-b border-[#e4e7e9] dark:border-border pb-5 text-sm font-bold uppercase">
            Price range
            <Select
              value={budget}
              onChange={(event) => updateFilter("budget", event.target.value)}
              className="font-normal normal-case"
            >
              <option value="">Any price</option>
              {[50, 100, 200, 500, 1000].map((price) => (
                <option key={price} value={price}>
                  Up to {formatPrice(price)}
                </option>
              ))}
            </Select>
          </label>
          <label className="grid gap-2 text-sm font-bold uppercase">
            Brand
            <Select
              value={brand}
              onChange={(event) => updateFilter("brand", event.target.value)}
              className="font-normal normal-case"
            >
              <option value="">All brands</option>
              {brands.map((brand) => (
                <option key={brand}>{brand}</option>
              ))}
            </Select>
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Customer rating
            <Select
              value={params.get("rating") ?? ""}
              onChange={(e) => updateFilter("rating", e.target.value)}
            >
              <option value="">Any rating</option>
              {[4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} stars and up
                </option>
              ))}
            </Select>
          </label>
        </aside>
        <section className="min-w-0">
          <h1 className="mb-4 text-3xl font-semibold">Shop Products</h1>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <form
              className="flex flex-1 items-end gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                updateFilter("q", search.trim());
              }}
            >
              <label className="grid w-full max-w-68 gap-2 text-sm font-medium">
                Search products
                <Input
                  type="search"
                  placeholder="Search for anything..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="h-10"
                />
              </label>
              <Button type="submit" variant="outline" className="h-10">
                Search
              </Button>
            </form>
            <label className="grid gap-2 text-sm font-medium">
              Sort by
              <Select
                value={sort}
                onChange={(event) => updateFilter("sort", event.target.value)}
              >
                <option value="newest">Newest</option>
                <option value="price-low">Price low to high</option>
                <option value="price-high">Price high to low</option>
                <option value="name">Name</option>
              </Select>
            </label>
          </div>
          {status === "ready" && (
            <p className="mb-4 rounded-sm bg-[#f2f4f5] dark:bg-muted px-4 py-3 text-sm">
              <strong>{results.length}</strong>{" "}
              {results.length === 1 ? "result" : "results"} found
              {query && <> for “{query}”</>}
            </p>
          )}
          {results.length ? (
            <ProductGrid items={results} />
          ) : (
            <CatalogMessage
              empty={
                products.length
                  ? "No products match your filters."
                  : "The catalog is empty."
              }
            />
          )}
        </section>
      </div>
    </main>
  );
}

export function ProductSummary({ product }: { product: Product }) {
  const category = useCatalog((state) =>
    state.categories.find(({ id }) => id === product.category_id),
  );
  const comparing = useShopping((state) => state.compare.includes(product.id));
  const toggleCompare = useShopping((state) => state.toggleCompare);
  const cartCount = useShopping((state) => state.cart[product.id] ?? 0);
  const addToCart = useShopping((state) => state.addToCart);
  const router = useRouter();

  function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (cartCount >= product.stock) return;
    const quantity = Number(new FormData(event.currentTarget).get("quantity"));
    addToCart(product.id, product.stock, quantity);
    const button = (event.nativeEvent as SubmitEvent)
      .submitter as HTMLButtonElement | null;
    if (button?.value === "buy") router.push("/checkout");
    else toast.success("Added to cart.");
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="grid min-h-56 place-items-center self-start rounded-sm border border-[#e4e7e9] dark:border-border p-5">
        <img
          src={product.image_path}
          alt={product.title}
          width={314}
          height={314}
          className="aspect-square w-full max-w-96 object-contain mix-blend-multiply"
        />
      </div>
      <section className="space-y-4">
        <h1 className="text-2xl leading-tight font-semibold sm:text-3xl">
          {product.title}
        </h1>
        <dl className="grid grid-cols-2 gap-3 text-sm text-[#475156] dark:text-muted-foreground">
          <div>
            <dt className="inline">SKU</dt>{" "}
            <dd className="inline font-semibold">{product.sku}</dd>
          </div>
          <div>
            <dt className="inline">Availability</dt>{" "}
            <dd
              className={`inline font-semibold ${product.stock ? "text-[#248909]" : "text-[#b42318]"}`}
            >
              {product.stock ? "In stock" : "Sold out"}
            </dd>
          </div>
          <div>
            <dt className="inline">Brand</dt>{" "}
            <dd className="inline font-semibold">{product.brand}</dd>
          </div>
          <div>
            <dt className="inline">Category</dt>{" "}
            <dd className="inline font-semibold">{category?.name}</dd>
          </div>
        </dl>
        {product.tags.length > 0 && (
          <p className="text-sm">Tags · {product.tags.join(", ")}</p>
        )}
        <div className="[&_span]:text-2xl">
          <Price product={product} />
        </div>
        <form
          onSubmit={add}
          className="space-y-4 border-t border-[#e4e7e9] dark:border-border pt-4"
        >
          <label className="grid max-w-40 gap-2 text-sm font-medium">
            Quantity
            <Input
              key={Math.max(0, product.stock - cartCount)}
              name="quantity"
              type="number"
              min="1"
              max={Math.max(1, product.stock - cartCount)}
              defaultValue="1"
              required
              disabled={cartCount >= product.stock}
              className="h-11"
            />
          </label>
          <div className="flex flex-wrap gap-3">
            <Action type="submit" disabled={cartCount >= product.stock}>
              {product.stock === 0
                ? "Sold out"
                : cartCount >= product.stock
                  ? "Stock limit"
                  : "Add to cart"}
            </Action>
            <Button
              type="submit"
              value="buy"
              variant="outline"
              disabled={cartCount >= product.stock}
              className="h-11 rounded-sm border-[#fa8232] px-5"
            >
              Buy now
            </Button>
          </div>
        </form>
        <div className="flex flex-wrap gap-3">
          <WishlistButton product={product} />
          <Button
            type="button"
            variant="outline"
            aria-pressed={comparing}
            onClick={() => toggleCompare(product.id)}
          >
            {comparing ? "Remove from compare" : "Add to compare"}
          </Button>
        </div>
        <div className="rounded-sm border border-[#e4e7e9] dark:border-border p-4">
          <p className="mb-2 font-semibold">Payment</p>
          <p className="flex items-center gap-2 text-sm text-[#475156] dark:text-muted-foreground">
            <CreditCard size={18} aria-hidden /> Cash on delivery
          </p>
        </div>
      </section>
    </div>
  );
}

export function ProductDetail({ id }: { id: string }) {
  const { products, categories, status } = useCatalog();
  const product = products.find((item) => item.id === id);
  const remember = useShopping((state) => state.rememberProduct);

  useEffect(() => {
    if (product) remember(product.id);
  }, [product, remember]);

  if (!product && status !== "ready")
    return (
      <main className={`${container} py-10`}>
        <CatalogMessage empty="Loading product…" />
      </main>
    );
  if (!product) return <MissingPage />;

  const related = products
    .filter(
      (item) =>
        item.category_id === product.category_id && item.id !== product.id,
    )
    .slice(0, 4);
  const category = categories.find((item) => item.id === product.category_id);
  return (
    <main>
      <Breadcrumb
        items={["Shop", ...(category ? [category.name] : []), product.title]}
      />
      <div className={`${container} space-y-10 py-10`}>
        <ProductSummary product={product} />
        <Panel title="Description">
          <p className="whitespace-pre-line leading-7 text-[#475156] dark:text-muted-foreground">
            {product.description}
          </p>
        </Panel>
        <ProductReviews product={product} />
        {related.length > 0 && (
          <section>
            <h2 className="mb-4 text-2xl font-semibold">Related Products</h2>
            <ProductGrid items={related} />
          </section>
        )}
      </div>
    </main>
  );
}

const cell = "px-4 py-3 text-left";

function useCartItems() {
  const products = useCatalog((state) => state.products);
  const cart = useShopping((state) => state.cart);
  return products.flatMap((product) =>
    cart[product.id] > 0 ? [{ product, quantity: cart[product.id] }] : [],
  );
}

export function CartTable({ wishlist = false }: { wishlist?: boolean }) {
  const { products, status } = useCatalog();
  const { cart, wishlist: saved, toggleWishlist, setQuantity } = useShopping();
  const items = products.filter((product) =>
    wishlist ? saved.includes(product.id) : cart[product.id] > 0,
  );
  if (status !== "ready" || !items.length)
    return (
      <CatalogMessage
        empty={wishlist ? "Your wishlist is empty." : "Your cart is empty."}
      />
    );

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[510px] border-collapse text-sm">
        <caption className="sr-only">
          {wishlist ? "Wishlist products" : "Products in your cart"}
        </caption>
        <thead className="bg-[#f2f4f5] dark:bg-muted text-[#475156] dark:text-muted-foreground">
          <tr>
            {[
              "Products",
              "Price",
              wishlist ? "Stock status" : "Quantity",
              wishlist ? "Actions" : "Subtotal",
            ].map((label) => (
              <th
                key={label}
                scope="col"
                className={`${cell} text-xs uppercase`}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((product) => (
            <tr
              key={product.id}
              className="border-b border-[#e4e7e9] dark:border-border"
            >
              <td className={cell}>
                <div className="flex min-w-44 items-center gap-2">
                  <Button
                    type="button"
                    size="icon-sm"
                    variant="ghost"
                    aria-label={`Remove ${product.title}`}
                    onClick={() =>
                      wishlist
                        ? toggleWishlist(product.id)
                        : setQuantity(product.id, 0, product.stock)
                    }
                  >
                    <X aria-hidden />
                  </Button>
                  <img
                    src={product.image_path}
                    alt=""
                    width={314}
                    height={314}
                    loading="lazy"
                    className="aspect-square w-12 shrink-0 object-contain mix-blend-multiply"
                  />
                  <Link
                    href={`/products/${product.id}`}
                    className="hover:underline"
                  >
                    {product.title}
                  </Link>
                </div>
              </td>
              <td className={cell}>
                <Price product={product} />
              </td>
              <td className={cell}>
                {wishlist ? (
                  <span className="font-semibold">
                    {product.stock ? "In stock" : "Sold out"}
                  </span>
                ) : (
                  <>
                    <div className="flex items-center gap-2 whitespace-nowrap">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon-sm"
                        aria-label={`Decrease ${product.title} quantity`}
                        onClick={() =>
                          setQuantity(
                            product.id,
                            cart[product.id] - 1,
                            product.stock,
                          )
                        }
                      >
                        −
                      </Button>
                      {cart[product.id]}
                      <Button
                        type="button"
                        variant="outline"
                        size="icon-sm"
                        aria-label={`Increase ${product.title} quantity`}
                        disabled={cart[product.id] >= product.stock}
                        onClick={() =>
                          setQuantity(
                            product.id,
                            cart[product.id] + 1,
                            product.stock,
                          )
                        }
                      >
                        +
                      </Button>
                    </div>
                    {cart[product.id] > product.stock && (
                      <p className="mt-1 text-xs text-red-700">
                        {product.stock} available
                      </p>
                    )}
                  </>
                )}
              </td>
              <td className={cell}>
                {wishlist ? (
                  <AddToCart product={product} className="h-8 px-3 text-xs" />
                ) : (
                  formatPrice(product.price * cart[product.id])
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CartTotals({ checkout = false }: { checkout?: boolean }) {
  const items = useCartItems();
  const submitting = useOrdersStore((state) => state.submitting);
  const total =
    items.reduce(
      (sum, { product, quantity }) =>
        sum + Math.round(product.price * 100) * quantity,
      0,
    ) / 100;
  const unavailable = items.some(
    ({ product, quantity }) => quantity > product.stock,
  );

  return (
    <Panel title={checkout ? "Order Summary" : "Cart Totals"}>
      {checkout && (
        <ul className="mb-4 space-y-2">
          {items.map(({ product, quantity }) => (
            <li className="flex items-center gap-3 text-sm" key={product.id}>
              <img
                src={product.image_path}
                alt=""
                width={314}
                height={314}
                className="aspect-square w-12 shrink-0 object-contain mix-blend-multiply"
              />
              <span>
                {product.title}
                <strong className="block text-[#1477a5]">
                  {quantity} × {formatPrice(product.price)}
                </strong>
              </span>
            </li>
          ))}
        </ul>
      )}
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between gap-2">
          <dt className="text-[#5f6c72] dark:text-muted-foreground">
            Subtotal
          </dt>
          <dd>{formatPrice(total)}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-[#5f6c72] dark:text-muted-foreground">
            Shipping
          </dt>
          <dd>Free</dd>
        </div>
        <div className="flex justify-between gap-2 border-t border-[#e4e7e9] dark:border-border pt-3 font-semibold">
          <dt>Total</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>
      {unavailable && (
        <p role="alert" className="mt-3 text-sm text-red-700">
          Adjust unavailable quantities in your cart.
        </p>
      )}
      {checkout ? (
        <Action
          type="submit"
          form="checkout-form"
          disabled={!items.length || unavailable || submitting}
          className="mt-5 w-full"
        >
          {submitting ? "Placing order…" : "Place order"}
        </Action>
      ) : (
        items.length > 0 &&
        !unavailable && (
          <Action href="/checkout" className="mt-5 w-full">
            Proceed to checkout
          </Action>
        )
      )}
    </Panel>
  );
}

export function CartPage({ wishlist = false }: { wishlist?: boolean }) {
  const title = wishlist ? "Wishlist" : "Shopping Cart";
  return (
    <main>
      <Breadcrumb items={[title]} />
      <div
        className={`${container} grid gap-6 py-10 ${wishlist ? "" : "lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]"}`}
      >
        <section className="min-w-0 rounded-sm border border-[#e4e7e9] dark:border-border">
          <h1 className="p-5 text-xl font-semibold">{title}</h1>
          <CartTable wishlist={wishlist} />
          <div className="p-5">
            <Action
              href="/products"
              className="border border-[#1477a5] bg-white dark:bg-card text-[#1477a5] hover:bg-[#e4eff4]"
            >
              Return to shop
            </Action>
          </div>
        </section>
        {!wishlist && (
          <aside className="self-start">
            <CartTotals />
          </aside>
        )}
      </div>
    </main>
  );
}

export function ComparePage() {
  const { products, categories } = useCatalog();
  const { compare, toggleCompare } = useShopping();
  const items = products.filter((product) => compare.includes(product.id));
  const rows = [
    { label: "Price", value: (product: Product) => formatPrice(product.price) },
    {
      label: "Stock status",
      value: (product: Product) =>
        product.stock > 0 ? "In stock" : "Sold out",
    },
    { label: "Brand", value: (product: Product) => product.brand },
    {
      label: "Category",
      value: (product: Product) =>
        categories.find(({ id }) => id === product.category_id)?.name,
    },
  ];

  return (
    <main>
      <Breadcrumb items={["Compare"]} />
      <section className={`${container} py-10`}>
        <h1 className="mb-5 text-2xl font-semibold">Compare Products</h1>
        {items.length ? (
          <div className="overflow-x-auto rounded-sm border border-[#e4e7e9] dark:border-border">
            <table className="w-full min-w-[540px] text-sm">
              <thead>
                <tr>
                  <th className={cell} scope="col">
                    Product
                  </th>
                  {items.map((product) => (
                    <th key={product.id} scope="col" className={cell}>
                      <img
                        src={product.image_path}
                        alt=""
                        width={314}
                        height={314}
                        className="aspect-square w-32 object-contain mix-blend-multiply"
                      />
                      <Link
                        href={`/products/${product.id}`}
                        className="block py-2 hover:underline"
                      >
                        {product.title}
                      </Link>
                      <div className="flex flex-wrap items-center gap-2">
                        <AddToCart product={product} />
                        <Button
                          variant="ghost"
                          aria-label={`Remove ${product.title} from compare`}
                          onClick={() => toggleCompare(product.id)}
                        >
                          <X aria-hidden />
                        </Button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(({ label, value }) => (
                  <tr className="odd:bg-[#f2f4f5] dark:bg-muted" key={label}>
                    <th scope="row" className={cell}>
                      {label}
                    </th>
                    {items.map((product) => (
                      <td key={product.id} className={cell}>
                        {value(product)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <CatalogMessage empty="Add products from their detail pages to compare them here." />
        )}
      </section>
    </main>
  );
}

const billingFields = [
  { name: "name", label: "Full name", autoComplete: "name", type: "text" },
  { name: "email", label: "Email", autoComplete: "email", type: "email" },
  { name: "phone", label: "Phone number", autoComplete: "tel", type: "tel" },
  {
    name: "street",
    label: "Street address",
    autoComplete: "street-address",
    type: "text",
  },
  { name: "city", label: "City", autoComplete: "address-level2", type: "text" },
  {
    name: "region",
    label: "Region / State",
    autoComplete: "address-level1",
    type: "text",
  },
  {
    name: "postal_code",
    label: "Postal code",
    autoComplete: "postal-code",
    type: "text",
  },
  {
    name: "country",
    label: "Country",
    autoComplete: "country-name",
    type: "text",
  },
] as const;

export function CheckoutPage() {
  const items = useCartItems();
  const { status, load } = useCatalog();
  const { user, ready, setAuthDialogOpen } = useAuthStore();
  const place = useOrdersStore((state) => state.place);
  const clearCart = useShopping((state) => state.clearCart);
  const router = useRouter();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (
      !user ||
      !items.length ||
      items.some(({ product, quantity }) => quantity > product.stock)
    )
      return;
    const fields = new FormData(event.currentTarget);
    const field = (name: keyof ShippingAddress) =>
      String(fields.get(name) ?? "").trim();
    if (billingFields.some(({ name }) => !field(name)))
      return toast.error("Fill in the billing information.");
    const shipping: ShippingAddress = {
      name: field("name"),
      email: field("email"),
      phone: field("phone"),
      street: field("street"),
      city: field("city"),
      region: field("region"),
      postal_code: field("postal_code"),
      country: field("country"),
      notes: field("notes"),
    };
    const orderItems = items.map(({ product, quantity }) => ({
      id: product.id,
      title: product.title,
      price: product.price,
      quantity,
    }));
    const total =
      orderItems.reduce(
        (sum, item) => sum + Math.round(item.price * 100) * item.quantity,
        0,
      ) / 100;
    try {
      const order = await place({
        user_id: user.auth_user_id,
        shipping,
        items: orderItems,
        total,
      });
      if (!order) return;
      clearCart();
      router.push(`/checkout/success?id=${encodeURIComponent(order.id)}`);
    } catch (error) {
      toast.error(getErrorMessage(error));
      void load();
    }
  }

  return (
    <main>
      <Breadcrumb items={["Shopping Cart", "Checkout"]} />
      <div className={`${container} grid gap-7 py-10 lg:grid-cols-[2fr_1fr]`}>
        <section className="space-y-6">
          <h1 className="text-2xl font-semibold">Billing Information</h1>
          {status !== "ready" || !items.length ? (
            <CatalogMessage empty="Your cart is empty." />
          ) : !ready ? (
            <p>Checking your session…</p>
          ) : !user ? (
            <Panel title="Sign in to check out">
              <Action onClick={() => setAuthDialogOpen(true)}>Sign in</Action>
            </Panel>
          ) : (
            <form
              id="checkout-form"
              key={user.auth_user_id}
              onSubmit={submit}
              className="space-y-5"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                {billingFields.map(({ name, label, autoComplete, type }) => (
                  <label key={name} className="grid gap-2 text-sm font-medium">
                    {label}
                    <Input
                      name={name}
                      type={type}
                      autoComplete={autoComplete}
                      required
                      maxLength={160}
                      defaultValue={
                        name === "name"
                          ? user.name
                          : name === "email"
                            ? user.email
                            : name === "phone"
                              ? (user.phone ?? "")
                              : (user.address?.[name] ?? "")
                      }
                    />
                  </label>
                ))}
              </div>
              <Panel title="Payment Option">
                <p className="flex items-center gap-2 text-sm">
                  <CreditCard
                    size={22}
                    className="text-[#1477a5]"
                    aria-hidden
                  />{" "}
                  Cash on delivery
                </p>
              </Panel>
              <Panel title="Additional Information">
                <label className="grid gap-2 text-sm">
                  Order notes (optional)
                  <textarea
                    name="notes"
                    maxLength={1000}
                    className="min-h-24 rounded-sm border border-input p-3"
                  />
                </label>
              </Panel>
            </form>
          )}
        </section>
        {ready && user && status === "ready" && items.length > 0 && (
          <aside className="self-start">
            <CartTotals checkout />
          </aside>
        )}
      </div>
    </main>
  );
}

export function useCustomerOrders() {
  const userId = useAuthStore((state) => state.user?.auth_user_id);
  const ready = useAuthStore((state) => state.ready);
  const { owner, orders, status, error, load } = useOrdersStore();
  useEffect(() => {
    if (userId) void load(userId);
  }, [userId, load]);

  return {
    orders: owner === userId ? orders : [],
    loading:
      !ready ||
      (Boolean(userId) &&
        (owner !== userId || status === "loading" || status === "idle")),
    error: owner === userId ? error : null,
  };
}

export function CheckoutSuccess() {
  return (
    <Suspense fallback={<p className={`${container} py-10`}>Loading order…</p>}>
      <SuccessContent />
    </Suspense>
  );
}

function SuccessContent() {
  const id = useSearchParams().get("id");
  const { orders, loading, error } = useCustomerOrders();
  const order = orders.find((item) => item.id === id);
  return (
    <main>
      <Breadcrumb items={["Checkout", "Success"]} />
      <section
        className={`${container} grid justify-items-center gap-4 py-20 text-center`}
      >
        {order ? (
          <>
            <CheckCircle2
              width={62}
              height={62}
              className="text-[#248909]"
              aria-hidden
            />
            <h1 className="text-2xl font-semibold">Your order was placed</h1>
            <p className="break-all text-[#5f6c72] dark:text-muted-foreground">
              Order number {order.id}
            </p>
            <Action href={orderLink(order.id)}>View order</Action>
          </>
        ) : (
          <h1 className="text-xl font-semibold">
            {loading ? "Loading order…" : (error ?? "Order unavailable")}
          </h1>
        )}
        <Action
          href="/products"
          className="border border-[#fa8232] bg-white dark:bg-card hover:bg-[#fff2e9]"
        >
          Continue shopping
        </Action>
      </section>
    </main>
  );
}

export function OrderDetailContent() {
  return (
    <Suspense fallback={<p>Loading order…</p>}>
      <OrderDetail />
    </Suspense>
  );
}

function OrderDetail() {
  const id = useSearchParams().get("id");
  const { orders, loading, error } = useCustomerOrders();
  const order = orders.find((item) => item.id === id);
  if (!order)
    return (
      <p role={error ? "alert" : undefined}>
        {loading ? "Loading order…" : (error ?? "Order unavailable.")}
      </p>
    );

  const stages = [
    { status: "placed", icon: Check },
    { status: "packing", icon: Package },
    { status: "shipped", icon: Truck },
    { status: "delivered", icon: CheckCircle2 },
  ] as const;
  const progress = stages.findIndex(({ status }) => order.status === status);
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between gap-3 rounded-sm border border-[#f3de6d] bg-[#fff8db] p-5">
        <div>
          <p className="break-all font-semibold">{order.id}</p>
          <p className="mt-1 text-sm text-[#475156] dark:text-muted-foreground">
            {new Date(order.created_at).toLocaleDateString("en-US")}
          </p>
        </div>
        <p className="text-xl font-semibold text-[#1477a5]">
          {formatPrice(order.total)}
        </p>
      </div>
      <ol className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stages.map(({ status, icon: Icon }, index) => (
          <li
            aria-current={status === order.status ? "step" : undefined}
            className={`grid justify-items-center gap-2 border-t-4 pt-3 text-center text-sm ${index <= progress ? "border-[#fa8232]" : "border-[#e4e7e9] dark:border-border text-[#5f6c72] dark:text-muted-foreground"}`}
            key={status}
          >
            <Icon size={26} aria-hidden />
            {orderStatuses[status]}
          </li>
        ))}
      </ol>
      <Panel title="Items">
        <ul className="divide-y divide-[#e4e7e9] text-sm">
          {order.items.map((item) => (
            <li key={item.id} className="flex justify-between gap-3 py-2">
              <Link className="underline" href={`/products/${item.id}`}>
                {item.quantity} × {item.title} · View or review
              </Link>
              <strong>{formatPrice(item.price * item.quantity)}</strong>
            </li>
          ))}
        </ul>
      </Panel>
      <Panel title="Shipping Address">
        <address className="break-words text-sm not-italic">
          {order.shipping.name}
          <br />
          {order.shipping.street}
          <br />
          {order.shipping.city}, {order.shipping.region}{" "}
          {order.shipping.postal_code}
          <br />
          {order.shipping.country}
        </address>
      </Panel>
    </div>
  );
}

export function TrackOrder({ details = false }: { details?: boolean }) {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const ready = useAuthStore((state) => state.ready);

  return (
    <main>
      <Breadcrumb
        items={details ? ["Track Order", "Details"] : ["Track Order"]}
      />
      <section className={`${container} space-y-5 py-10`}>
        <h1 className="text-2xl font-semibold">
          {details ? "Order Details" : "Track Order"}
        </h1>
        {!ready ? (
          <p>Checking your session…</p>
        ) : !user ? (
          <Action href="/sign-in">Sign in to track an order</Action>
        ) : details ? (
          <OrderDetailContent />
        ) : (
          <form
            className="grid max-w-lg gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              const id = String(
                new FormData(event.currentTarget).get("id"),
              ).trim();
              if (id)
                router.push(
                  `/track-order/details?id=${encodeURIComponent(id)}`,
                );
            }}
          >
            <p className="text-[#475156] dark:text-muted-foreground">
              Enter the order number from your account.
            </p>
            <label className="grid gap-2 text-sm font-medium">
              Order ID
              <Input name="id" required />
            </label>
            <Action type="submit" className="justify-self-start">
              Track order
            </Action>
            <Link
              href="/account/orders"
              className="text-sm font-semibold text-[#1477a5] hover:underline"
            >
              View order history
            </Link>
          </form>
        )}
      </section>
    </main>
  );
}
