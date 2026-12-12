"use client";

import { supabase } from "@/lib/supabaseClient";
import { toast } from "sonner";
import Link from "next/link";
import { Action } from "@/components/Action";
import { container } from "@/lib/classes";
import { Brand } from "./Header";

import { categoryLink } from "@/data";
import { useCatalog } from "@/store/useCatalogStore";

const quickLinks = [
  ["Shop Product", "/products"],
  ["Shopping Cart", "/cart"],
  ["Wishlist", "/wishlist"],
  ["Compare", "/compare"],
  ["Track Order", "/track-order"],
  ["Customer Help", "/contact"],
  ["About Us", "/about-us"],
  ["Blog", "/blog"],
];

export function Newsletter() {
  return (
    <section
      aria-labelledby="newsletter-heading"
      className="bg-[#1b6392] px-4 py-14 text-center text-white"
    >
      <h2
        id="newsletter-heading"
        className="text-2xl font-semibold sm:text-3xl"
      >
        Subscribe to our newsletter
      </h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-white/85">
        Get the latest product updates, new arrivals, and offers from Clicon.
      </p>
      <NewsletterForm />
    </section>
  );
}

export default function Footer() {
  const categories = useCatalog((state) => state.categories);
  return (
    <footer className="mt-auto bg-[#191c1f] text-white">
      <div
        className={`${container} grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_0.9fr_1.15fr]`}
      >
        <div className="space-y-3">
          <Brand footer />
          <p className="text-sm text-[#adb7bc]">Customer support</p>
          <p className="font-semibold">+1 (202) 555-0148</p>
          <p className="text-sm leading-6 text-[#adb7bc]">
            4517 Washington Ave.
            <br />
            Manchester, Kentucky 39495
          </p>
          <p className="text-sm">support@clicon.com</p>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase">Top category</h2>
          <ul className="space-y-2 text-sm text-[#adb7bc]">
            {categories.slice(0, 6).map(({ id, name }) => (
              <li key={id}>
                <Link className="hover:text-white" href={categoryLink(id)}>
                  {name}
                </Link>
              </li>
            ))}
            {!categories.length && (
              <li>
                <Link href="/products" className="hover:text-white">
                  Browse products
                </Link>
              </li>
            )}
          </ul>
        </div>
        <nav aria-label="Footer navigation">
          <h2 className="mb-4 text-sm font-semibold uppercase">Quick links</h2>
          <ul className="space-y-2 text-sm text-[#adb7bc]">
            {quickLinks.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase">Download app</h2>
          <div className="grid max-w-40 gap-2 text-sm">
            <p className="rounded-sm bg-[#303639] px-3 py-2">
              <small className="block">Get it on</small>Google Play
            </p>
            <p className="rounded-sm bg-[#303639] px-3 py-2">
              <small className="block">Available on the</small>App Store
            </p>
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase">Popular tags</h2>
          <ul className="flex flex-wrap gap-2 text-sm">
            {[
              "Game",
              "iPhone",
              "TV",
              "Laptop",
              "Tablet",
              "Headphones",
              "Camera",
            ].map((tag) => (
              <li
                className="rounded-sm border border-[#475156] px-2 py-1"
                key={tag}
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-[#303639] px-4 py-5 text-center text-sm text-[#adb7bc]">
        © Clicon. All rights reserved.
      </p>
    </footer>
  );
}

export function NewsletterForm() {
  return (
    <form
      className="mx-auto mt-5 flex max-w-lg gap-2 rounded bg-card p-2 text-foreground"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const { error } = await supabase.rpc("subscribe_newsletter", {
          address: new FormData(form).get("email"),
        });
        if (error) return toast.error(error.message);
        form.reset();
        toast.success("Subscription saved");
      }}
    >
      <input
        type="email"
        name="email"
        required
        maxLength={254}
        aria-label="Newsletter email address"
        placeholder="Email address"
        className="min-w-0 flex-1 px-2"
      />
      <Action type="submit">Subscribe</Action>
    </form>
  );
}
