"use client";

import Link from "next/link";
import {
  Clock3,
  CreditCard,
  LayoutGrid,
  Package,
  Settings,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import type { FormEvent, ReactNode } from "react";
import { toast } from "sonner";
import { OrderDetailContent, useCustomerOrders } from "./Commerce";
import { Action } from "@/components/Action";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Panel } from "@/components/Panel";
import { CatalogMessage, ProductGrid } from "@/components/ProductGrid";
import { Input } from "@/components/ui/input";
import { formatPrice } from "@/data";
import { blueLink, container } from "@/lib/classes";
import { saveAddressFns } from "@/service/helper/user.function";
import { getErrorMessage } from "@/service/helper/global.helper";
import {
  orderLink,
  orderStatuses,
  type ShippingAddress,
} from "@/service/helper/order.function";
import { useCatalog } from "@/store/useCatalogStore";
import { useShopping } from "@/store/useShoppingStore";
import useAuthStore from "@/store/useAuthStore";
import useUsersStore from "@/store/useUsersStore";

const accountLinks = [
  { label: "Dashboard", href: "/account", icon: LayoutGrid },
  { label: "Order History", href: "/account/orders", icon: ShoppingBag },
  { label: "Cards & Address", href: "/account/cards", icon: CreditCard },
  {
    label: "Browsing History",
    href: "/account/browsing-history",
    icon: Clock3,
  },
  { label: "Settings", href: "/account/settings", icon: Settings },
];

export function OrderHistory({ limit }: { limit?: number }) {
  const { orders, loading, error } = useCustomerOrders();
  if (!orders.length)
    return (
      <p
        role={error ? "alert" : "status"}
        className="rounded-sm border border-[#e4e7e9] dark:border-border p-4 text-sm text-[#475156] dark:text-muted-foreground"
      >
        {loading ? "Loading orders…" : (error ?? "You have no orders yet.")}
      </p>
    );
  return (
    <div className="overflow-x-auto rounded-sm border border-[#e4e7e9] dark:border-border">
      <table className="w-full min-w-[555px] text-left text-sm">
        <thead className="bg-[#f2f4f5] dark:bg-muted text-xs uppercase text-[#475156] dark:text-muted-foreground">
          <tr>
            {["Order ID", "Status", "Date", "Total", "Action"].map((label) => (
              <th scope="col" className="px-4 py-3" key={label}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#e4e7e9]">
          {orders.slice(0, limit ?? orders.length).map((order) => (
            <tr key={order.id}>
              <th scope="row" className="px-4 py-4 font-semibold">
                {order.id.slice(0, 8)}
              </th>
              <td className="px-4 py-4 font-semibold text-[#1b6392]">
                {orderStatuses[order.status]}
              </td>
              <td className="px-4 py-4 text-[#475156] dark:text-muted-foreground">
                {new Date(order.created_at).toLocaleDateString("en-US")}
              </td>
              <td className="px-4 py-4">{formatPrice(order.total)}</td>
              <td className="px-4 py-4">
                <Link href={orderLink(order.id)} className={blueLink}>
                  View details
                  <span className="sr-only"> for order {order.id}</span>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AccountShell({
  title,
  active,
  children,
}: {
  title: string;
  active: string;
  children: ReactNode;
}) {
  return (
    <main>
      <Breadcrumb items={["User Account", title]} />
      <div
        className={`${container} grid gap-6 py-10 lg:grid-cols-[245px_minmax(0,1fr)]`}
      >
        <aside className="self-start rounded-sm border border-[#e4e7e9] dark:border-border">
          <nav
            aria-label="Account navigation"
            className="grid grid-cols-2 py-2 sm:grid-cols-3 lg:grid-cols-1"
          >
            {accountLinks.map(({ label, href, icon: Icon }) => (
              <Link
                aria-current={active === href ? "page" : undefined}
                className={`flex items-center gap-2 px-4 py-3 text-sm ${active === href ? "bg-[#fa8232] font-semibold text-[#191c1f]" : "text-[#475156] dark:text-muted-foreground hover:bg-[#f2f4f5] dark:bg-muted"}`}
                key={href}
                href={href}
              >
                <Icon size={17} aria-hidden />
                {label}
              </Link>
            ))}
          </nav>
        </aside>
        <div className="min-w-0 space-y-6">
          <h1 className="text-2xl font-semibold">{title}</h1>
          {children}
        </div>
      </div>
    </main>
  );
}

function Address({ address }: { address?: ShippingAddress }) {
  return (
    <Panel title="Last Shipping Address">
      {address ? (
        <address className="break-words text-sm leading-6 text-[#475156] dark:text-muted-foreground not-italic">
          <strong>{address.name}</strong>
          <br />
          {address.street}
          <br />
          {address.city}, {address.region} {address.postal_code}
          <br />
          {address.country}
          <br />
          {address.phone}
        </address>
      ) : (
        <p className="text-sm text-[#475156] dark:text-muted-foreground">
          Your checkout address will appear here after your first order.
        </p>
      )}
    </Panel>
  );
}

export function Dashboard() {
  const user = useAuthStore((state) => state.user);
  const { orders, loading } = useCustomerOrders();
  const delivered = orders.filter(
    ({ status }) => status === "delivered",
  ).length;
  const stats = [
    {
      icon: Package,
      label: "Total orders",
      value: orders.length,
      color: "bg-[#e4eff4]",
    },
    {
      icon: Clock3,
      label: "Pending orders",
      value: orders.length - delivered,
      color: "bg-[#fff2e9]",
    },
    {
      icon: ShoppingBag,
      label: "Delivered orders",
      value: delivered,
      color: "bg-[#eaf6e5]",
    },
  ];
  return (
    <AccountShell title="Dashboard" active="/account">
      {user && <h2 className="text-xl font-semibold">Hello, {user.name}</h2>}
      <div className="grid gap-4 xl:grid-cols-3">
        <Panel title="Account Info">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full bg-[#e4eff4]">
              <UserRound size={22} aria-hidden />
            </span>
            <p className="font-semibold">{user?.name}</p>
          </div>
          <p className="mt-4 text-sm break-all text-[#475156] dark:text-muted-foreground">
            {user?.email}
          </p>
          <Action
            href="/account/settings"
            className="mt-4 h-9 border border-[#1477a5] bg-white dark:bg-card text-[#1477a5] hover:bg-[#e4eff4]"
          >
            Account settings
          </Action>
        </Panel>
        <Address address={orders[0]?.shipping} />
        <ul className="grid gap-2">
          {stats.map(({ icon: Icon, label, value, color }) => (
            <li
              key={label}
              className={`flex items-center gap-3 rounded-sm p-3 ${color}`}
            >
              <Icon size={22} className="text-[#1477a5]" aria-hidden />
              <div>
                <strong>{loading ? "—" : value}</strong>
                <p className="text-sm text-[#475156] dark:text-muted-foreground">
                  {label}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <section>
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-lg font-semibold">Recent Orders</h2>
          <Link href="/account/orders" className={blueLink}>
            View all orders
          </Link>
        </div>
        <OrderHistory limit={4} />
      </section>
    </AccountShell>
  );
}

export function OrdersPage() {
  return (
    <AccountShell title="Order History" active="/account/orders">
      <OrderHistory />
    </AccountShell>
  );
}

export function AccountOrderDetail() {
  return (
    <AccountShell title="Order Details" active="/account/orders">
      <OrderDetailContent />
    </AccountShell>
  );
}

export function CardsPage() {
  const user = useAuthStore((state) => state.user);
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user) return;
    const fields = new FormData(event.currentTarget);
    const address = Object.fromEntries(
      Array.from(fields, ([key, value]) => [key, String(value).trim()]),
    );
    try {
      const updated = await saveAddressFns(user.auth_user_id, address);
      useAuthStore.setState({ user: updated });
      toast.success("Address saved");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }
  const { orders } = useCustomerOrders();
  return (
    <AccountShell title="Cards & Address" active="/account/cards">
      {user && (
        <Panel title="Default shipping address">
          <form onSubmit={save} className="grid max-w-xl gap-3">
            {(
              ["street", "city", "region", "postal_code", "country"] as const
            ).map((key) => (
              <label className="grid gap-1 capitalize" key={key}>
                {key.replace("_", " ")}
                <Input
                  required
                  name={key}
                  defaultValue={user.address?.[key] ?? ""}
                />
              </label>
            ))}
            <Action type="submit">Save address</Action>
          </form>
        </Panel>
      )}
      <Panel title="Payment Options">
        <p className="flex items-center gap-2 text-sm">
          <CreditCard size={19} aria-hidden /> Cash on delivery
        </p>
      </Panel>
      <Address address={orders[0]?.shipping} />
    </AccountShell>
  );
}

export function BrowsingHistory() {
  const products = useCatalog((state) => state.products);
  const viewed = useShopping((state) => state.viewed);
  const items = viewed.flatMap((id) =>
    products.filter((item) => item.id === id),
  );
  return (
    <AccountShell title="Browsing History" active="/account/browsing-history">
      {items.length ? (
        <ProductGrid items={items} />
      ) : (
        <CatalogMessage empty="Products you view will appear here." />
      )}
    </AccountShell>
  );
}

export function SettingsContent() {
  const user = useAuthStore((state) => state.user);
  const { saving, saveProfile } = useUsersStore();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name")).trim();
    const phone = String(fields.get("phone")).trim();
    if (!name) return toast.error("Enter your name.");
    try {
      if (await saveProfile({ name, phone })) toast.success("Profile updated.");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  if (!user) return <p role="status">Loading profile…</p>;
  const editable = user.role === "user";
  return (
    <div className="space-y-5">
      <Panel title="Account Settings">
        <form key={user.auth_user_id} onSubmit={submit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium">
              Full name
              <Input
                name="name"
                required
                maxLength={120}
                readOnly={!editable}
                defaultValue={user.name}
              />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Phone number
              <Input
                name="phone"
                type="tel"
                maxLength={30}
                readOnly={!editable}
                defaultValue={user.phone ?? ""}
              />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Email
              <Input type="email" readOnly value={user.email} />
            </label>
          </div>
          {editable && (
            <Action type="submit" disabled={saving}>
              {saving ? "Saving…" : "Save changes"}
            </Action>
          )}
        </form>
      </Panel>
      <Panel title="Password">
        <Action href="/forgot-password">Send a password reset link</Action>
      </Panel>
    </div>
  );
}

export function SettingsPage() {
  return (
    <AccountShell title="Settings" active="/account/settings">
      <SettingsContent />
    </AccountShell>
  );
}
