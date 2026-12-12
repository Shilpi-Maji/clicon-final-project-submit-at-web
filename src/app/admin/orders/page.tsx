"use client";
import { useEffect } from "react";
import { orderStatuses, type Order } from "@/service/helper/order.function";
import { useAdminOrdersStore } from "@/store/useAdminOrdersStore";
import { formatPrice } from "@/data";

export default function Orders() {
  const { orders, busy, error, load, update } = useAdminOrdersStore();
  useEffect(() => {
    void load();
  }, [load]);
  return (
    <section className="grid gap-4 py-7">
      <h1 className="text-2xl font-bold">Customer orders</h1>
      {error && <p role="alert">{error}</p>}
      {!orders.length && <p>{busy ? "Loading orders…" : "No orders yet."}</p>}
      {orders.map((order) => (
        <article key={order.id} className="space-y-3 rounded-xl border p-5">
          <div className="flex flex-wrap justify-between gap-3">
            <h2 className="font-semibold">{order.shipping.name}</h2>
            <strong>{formatPrice(order.total)}</strong>
          </div>
          <p className="break-all text-sm">
            {order.id} · {new Date(order.created_at).toLocaleDateString()}
          </p>
          <p>
            {[
              order.shipping.street,
              order.shipping.city,
              order.shipping.region,
              order.shipping.postal_code,
              order.shipping.country,
            ].join(", ")}{" "}
            · {order.shipping.phone}
          </p>
          {order.shipping.notes && <p>{order.shipping.notes}</p>}
          <ul>
            {order.items.map((item) => (
              <li key={item.id}>
                {item.quantity} × {item.title}
              </li>
            ))}
          </ul>
          <label className="flex gap-3">
            Status
            <select
              disabled={busy}
              value={order.status}
              onChange={(e) =>
                void update(order.id, e.target.value as Order["status"])
              }
              className="rounded border bg-background"
            >
              {Object.entries(orderStatuses).map(([key, label]) => (
                <option value={key} key={key}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </article>
      ))}
    </section>
  );
}
