/* eslint-disable @next/next/no-img-element -- Use native image tags for local assets. */
"use client";

import Link from "next/link";
import { NewsletterForm } from "@/layouts/user-pannel/Footer";
import Home from "./Homepage";
import { ChevronRight, Search, X } from "lucide-react";
import LoginForm from "./LoginForm";
import { ProductSummary } from "./Commerce";
import { Action } from "@/components/Action";
import { Breadcrumb } from "@/components/Breadcrumb";
import { categoryLink, formatPrice } from "@/data";
import { useCatalog } from "@/store/useCatalogStore";
import { useShopping } from "@/store/useShoppingStore";
import { blueLink, container } from "@/lib/classes";

export type PreviewType =
  | "category-menu"
  | "account-popup"
  | "cart-popup"
  | "newsletter"
  | "quick-view";

export function ScreenPreview({ mode }: { mode: PreviewType }) {
  const { products, categories } = useCatalog();
  const cart = useShopping((state) => state.cart);
  const cartProducts = products.filter(({ id }) => cart[id] > 0);
  const firstProduct = products[0];
  const centered = mode === "newsletter" || mode === "quick-view";
  return (
    <div className="relative">
      <div aria-hidden={centered || undefined} inert={centered}>
        <Home />
      </div>
      {mode === "category-menu" && (
        <div
          className={`pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 ${container}`}
        >
          <aside
            aria-label="Category menu preview"
            className="pointer-events-auto grid w-full max-w-[620px] gap-4 rounded-sm border border-[#e4e7e9] dark:border-border bg-white dark:bg-card p-4 shadow-lg sm:grid-cols-[1fr_1.2fr]"
          >
            <ul className="divide-y divide-[#e4e7e9] text-sm">
              {categories.map(({ id, name }) => (
                <li key={id}>
                  <Link
                    href={categoryLink(id)}
                    className="flex items-center justify-between py-3"
                  >
                    {name}
                    <ChevronRight size={14} aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="hidden sm:block">
              <p className="mb-2 flex items-center gap-2 rounded-sm bg-[#f2f4f5] dark:bg-muted px-3 py-2 text-sm font-semibold">
                <Search size={15} aria-hidden /> Suggested products
              </p>
              {products.slice(0, 3).map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="flex items-center gap-3 border-b border-[#e4e7e9] dark:border-border py-2 text-sm"
                >
                  <img
                    src={product.image_path}
                    alt=""
                    width={314}
                    height={314}
                    loading="lazy"
                    className="w-14 shrink-0 aspect-square object-contain mix-blend-multiply"
                  />
                  {product.title}
                </Link>
              ))}
            </div>
          </aside>
        </div>
      )}
      {mode === "account-popup" && (
        <div
          className={`pointer-events-none absolute top-0 left-1/2 flex -translate-x-1/2 justify-end ${container}`}
        >
          <aside
            aria-label="Account popup preview"
            className="pointer-events-auto w-full max-w-[385px]"
          >
            <LoginForm />
          </aside>
        </div>
      )}
      {mode === "cart-popup" && (
        <div
          className={`pointer-events-none absolute top-0 left-1/2 flex -translate-x-1/2 justify-end ${container}`}
        >
          <aside
            aria-label="Cart popup preview"
            className="pointer-events-auto w-full max-w-[385px] rounded-sm border border-[#e4e7e9] dark:border-border bg-white dark:bg-card p-5 shadow-lg"
          >
            <p className="border-b border-[#e4e7e9] dark:border-border pb-3 font-semibold">
              Shopping Cart ({cartProducts.length})
            </p>
            <ul className="divide-y divide-[#e4e7e9]">
              {cartProducts.map((product) => (
                <li
                  key={product.id}
                  className="flex items-center gap-3 py-3 text-sm"
                >
                  <img
                    src={product.image_path}
                    alt=""
                    width={314}
                    height={314}
                    loading="lazy"
                    className="w-14 shrink-0 aspect-square object-contain mix-blend-multiply"
                  />
                  <div className="flex-1">
                    {product.title}
                    <p className="font-semibold text-[#1477a5]">
                      {cart[product.id]} × {formatPrice(product.price)}
                    </p>
                  </div>
                  <X size={17} aria-hidden />
                </li>
              ))}
            </ul>
            <p className="mb-3 flex justify-between border-t border-[#e4e7e9] dark:border-border pt-3 text-sm">
              Subtotal{" "}
              <strong>
                {formatPrice(
                  cartProducts.reduce(
                    (total, product) =>
                      total + cart[product.id] * product.price,
                    0,
                  ),
                )}
              </strong>
            </p>
            <div className="grid gap-2">
              <Action href="/checkout">Checkout</Action>
              <Action
                href="/cart"
                className="border border-[#fa8232] bg-white dark:bg-card hover:bg-[#fff2e9]"
              >
                View cart
              </Action>
            </div>
          </aside>
        </div>
      )}
      {centered && (
        <div className="absolute inset-0 bg-[#191c1f]/70">
          <section
            aria-label={
              mode === "newsletter"
                ? "Newsletter popup preview"
                : "Product quick view preview"
            }
            className={`relative mx-auto mt-10 w-[calc(100%-2rem)] rounded-sm bg-white dark:bg-card p-5 shadow-lg sm:p-8 ${mode === "newsletter" ? "max-w-2xl" : "max-w-5xl"}`}
          >
            <Link className="float-right underline" href="/">
              Close
            </Link>
            {mode === "newsletter" ? (
              <div className="grid items-center gap-5 sm:grid-cols-[1fr_0.7fr]">
                <div>
                  <h1 className="mb-2 text-2xl font-semibold">
                    Subscribe to our newsletter
                  </h1>
                  <p className="mb-4 text-sm leading-6 text-[#475156] dark:text-muted-foreground">
                    Get news about electronics, offers, and new arrivals.
                  </p>
                  <NewsletterForm />
                </div>
                <img
                  src="/images/wireless-headphones.png"
                  alt="Black wireless headphones"
                  width={314}
                  height={314}
                  loading="lazy"
                  className="hidden w-full sm:block aspect-square object-contain mix-blend-multiply"
                />
              </div>
            ) : firstProduct ? (
              <ProductSummary product={firstProduct} />
            ) : (
              <p>No products to preview.</p>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

export const storefrontScreens = [
  {
    name: "Storefront",
    routes: [
      ["Homepage", "/"],
      ["Category and search popup", "/preview/category-menu"],
      ["Account popup", "/preview/account-popup"],
      ["Shopping cart popup", "/preview/cart-popup"],
      ["Newsletter popup", "/preview/newsletter"],
      ["Product quick view", "/preview/quick-view"],
      ["Shop Page", "/products"],
      ["Product Detail", "/products"],
    ],
  },
  {
    name: "Orders and Checkout",
    routes: [
      ["Track Order", "/track-order"],
      ["Tracking Details", "/track-order/details"],
      ["Compare", "/compare"],
      ["Wishlist", "/wishlist"],
      ["Shopping Cart", "/cart"],
      ["Checkout", "/checkout"],
      ["Checkout Success", "/checkout/success"],
    ],
  },
  {
    name: "Sign-in and Support",
    routes: [
      ["Sign In", "/sign-in"],
      ["Forget Password", "/forgot-password"],
      ["Reset Password", "/reset-password"],
      ["Sign Up", "/sign-up"],
      ["Email Verification", "/verify-email"],
      ["FAQs", "/faq"],
      ["404 Error Page", "/preview/not-found"],
      ["About Us", "/about-us"],
      ["Customer Support", "/contact"],
      ["Blog List", "/blog"],
      ["Blog Detail", "/blog/choose-your-next-laptop"],
    ],
  },
  {
    name: "Customer Dashboard",
    routes: [
      ["Dashboard", "/account"],
      ["Order History", "/account/orders"],
      ["Order Details", "/account/orders/details"],
      ["Leave a Rating", "/account/orders/details/rating"],
      ["Cards & Address", "/account/cards"],
      ["Edit Card", "/account/cards/edit"],
      ["Browsing History", "/account/browsing-history"],
      ["Settings", "/account/settings"],
    ],
  },
  {
    name: "Admin",
    routes: [
      ["Dashboard", "/admin/dashboard"],
      ["Products", "/admin/products"],
      ["Category", "/admin/category"],
      ["Settings", "/admin/settings"],
    ],
  },
];

export function ScreenIndex() {
  return (
    <main>
      <Breadcrumb items={["Screen previews"]} />
      <div className={`${container} py-10`}>
        <h1 className="mb-5 text-3xl font-semibold">Screen Previews</h1>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {storefrontScreens.map((group) => (
            <section
              key={group.name}
              className="rounded-sm border border-[#e4e7e9] dark:border-border p-5"
            >
              <h2 className="mb-3 font-semibold">{group.name}</h2>
              <ul className="space-y-2">
                {group.routes.map(([label, href]) => (
                  <li key={href}>
                    <Link className={blueLink} href={href}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
