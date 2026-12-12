import Link from "next/link";
import { requireAccount } from "@/service/helper/server-auth.function";
import { formatPrice } from "@/data";

export default async function Dashboard() {
  const { client, user } = await requireAccount(["admin", "vendor"]);
  const profile = await client
    .from("users")
    .select("role")
    .eq("auth_user_id", user.id)
    .single();
  const admin = profile.data?.role === "admin";
  let query = client
    .from("products")
    .select("id,name,stock,isPublished")
    .order("stock");
  if (!admin) query = query.eq("auth_user_id", user.id);
  const products = await query;
  const orders = admin
    ? await client.from("orders").select("total,status")
    : null;
  if (products.error || orders?.error)
    return (
      <p role="alert">{products.error?.message ?? orders?.error?.message}</p>
    );
  const inventory = products.data ?? [];
  const low = inventory.filter((item) => item.stock <= 5);
  const stats = [
    ["Products", inventory.length],
    ["Low stock", low.length],
    ...(admin
      ? [
          ["Orders", orders?.data?.length ?? 0],
          [
            "Order value",
            formatPrice(
              orders?.data?.reduce(
                (sum, order) => sum + Number(order.total),
                0,
              ) ?? 0,
            ),
          ],
        ]
      : []),
  ];
  return (
    <section className="space-y-8 py-7">
      <h1 className="text-3xl font-bold">Store overview</h1>
      <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-xl border bg-card p-5">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-3 text-3xl font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
      <section className="rounded-xl border p-5">
        <h2 className="text-lg font-semibold">Inventory alerts</h2>
        {low.length ? (
          <ul>
            {low.map((item) => (
              <li key={item.id} className="flex justify-between border-b py-3">
                <span>{item.name}</span>
                <strong>{item.stock} left</strong>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2">
            All products have more than five units, or the catalog is empty.
          </p>
        )}
      </section>
      <Link className="underline" href="/admin/products">
        Manage products
      </Link>
    </section>
  );
}
