"use client";
import { type FormEvent } from "react";
import { toast } from "sonner";
import { useCustomerOrders } from "./Commerce";
import { addReviewFns } from "@/service/helper/review.function";
import { getErrorMessage } from "@/service/helper/global.helper";
import { useCatalog } from "@/store/useCatalogStore";
import type { Product } from "@/data";
import { Action } from "./Action";

export function ProductReviews({ product }: { product: Product }) {
  const { orders } = useCustomerOrders();
  const bought = orders.some((order) =>
    order.items.some((item) => item.id === product.id),
  );
  const load = useCatalog((state) => state.load);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    try {
      await addReviewFns(
        product.id,
        Number(fields.get("rating")),
        String(fields.get("body")),
      );
      form.reset();
      await load();
      toast.success("Review published");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }
  return (
    <section className="space-y-4 rounded border p-5">
      <h2 className="font-semibold">
        Customer reviews{" "}
        {product.rating > 0 && <span>· {product.rating.toFixed(1)} / 5</span>}
      </h2>
      {product.reviews.length === 0 && <p>No reviews yet.</p>}
      {product.reviews.map((review) => (
        <article key={review.id} className="border-t pt-3">
          <strong>{review.rating} / 5</strong> ·{" "}
          {new Date(review.created_at).toLocaleDateString()}
          <p>{review.body}</p>
        </article>
      ))}
      {bought && (
        <form onSubmit={submit} className="grid max-w-lg gap-3">
          <label>
            Rating{" "}
            <select name="rating" defaultValue="5" className="bg-background">
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-2">
            Your review
            <textarea
              className="rounded border p-2"
              required
              maxLength={600}
              name="body"
            />
          </label>
          <Action type="submit">Post review</Action>
        </form>
      )}
    </section>
  );
}
