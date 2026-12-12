/* eslint-disable @next/next/no-img-element -- Product images live in public/images. */
"use client";

import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { Action } from "@/components/Action";
import { Button } from "@/components/ui/button";
import { formatPrice, type Product } from "@/data";
import { cn } from "@/lib/utils";
import { useCatalog } from "@/store/useCatalogStore";
import { useShopping } from "@/store/useShoppingStore";

export function CatalogMessage({ empty }: { empty: string }) {
  const { status, load } = useCatalog();
  if (status === "loading")
    return (
      <p
        role="status"
        className="rounded-sm border border-[#e4e7e9] dark:border-border p-5 text-sm text-[#5f6c72] dark:text-muted-foreground"
      >
        Loading catalog…
      </p>
    );
  if (status === "error")
    return (
      <div
        role="alert"
        className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-[#e4e7e9] dark:border-border p-5 text-sm"
      >
        <p>The catalog is unavailable. Please try again.</p>
        <Action onClick={load} className="h-8">
          Retry
        </Action>
      </div>
    );
  return (
    <p className="rounded-sm border border-[#e4e7e9] dark:border-border p-5 text-sm text-[#5f6c72] dark:text-muted-foreground">
      {empty}
    </p>
  );
}

export function Price({ product }: { product: Product }) {
  return (
    <span className="flex flex-wrap gap-1.5 text-sm font-semibold text-[#1477a5]">
      {product.old_price !== null && (
        <del className="font-normal text-[#5f6c72] dark:text-muted-foreground">
          {formatPrice(product.old_price)}
        </del>
      )}
      {formatPrice(product.price)}
    </span>
  );
}

export function AddToCart({
  product,
  amount = 1,
  className,
}: {
  product: Product;
  amount?: number;
  className?: string;
}) {
  const count = useShopping((state) => state.cart[product.id] ?? 0);
  const addToCart = useShopping((state) => state.addToCart);

  return (
    <Action
      className={className}
      disabled={count >= product.stock}
      onClick={() => {
        addToCart(product.id, product.stock, amount);
        toast.success("Added to cart.");
      }}
    >
      <ShoppingCart aria-hidden />
      {product.stock === 0
        ? "Sold out"
        : count >= product.stock
          ? "Stock limit"
          : "Add to cart"}
    </Action>
  );
}

export function WishlistButton({
  product,
  iconOnly = false,
}: {
  product: Product;
  iconOnly?: boolean;
}) {
  const saved = useShopping((state) => state.wishlist.includes(product.id));
  const toggle = useShopping((state) => state.toggleWishlist);
  return (
    <Button
      type="button"
      variant="outline"
      size={iconOnly ? "icon-sm" : "default"}
      aria-pressed={saved}
      aria-label={
        iconOnly
          ? `${saved ? "Remove from" : "Add to"} wishlist: ${product.title}`
          : undefined
      }
      className={cn(
        "rounded-sm bg-white dark:bg-card",
        saved && "text-[#b9441c]",
      )}
      onClick={() => toggle(product.id)}
    >
      <Heart fill={saved ? "currentColor" : "none"} aria-hidden />
      {!iconOnly && (saved ? "Saved to wishlist" : "Add to wishlist")}
    </Button>
  );
}

function ProductCard({ product }: { product: Product }) {
  const tag =
    product.stock === 0
      ? "SOLD OUT"
      : product.old_price
        ? "SALE"
        : product.featured
          ? "FEATURED"
          : null;
  return (
    <article className="relative flex min-w-0 flex-col gap-2 rounded-xl transition-shadow hover:shadow-md border border-[#e4e7e9] dark:border-border bg-white dark:bg-card p-3 sm:p-4">
      {tag && (
        <span
          className={cn(
            "absolute left-2 top-2 z-10 rounded-sm px-2 py-1 text-xs font-bold",
            tag === "SOLD OUT" ? "bg-[#e4e7e9]" : "bg-[#efd33d]",
          )}
        >
          {tag}
        </span>
      )}
      <div className="absolute top-2 right-2 z-10">
        <WishlistButton product={product} iconOnly />
      </div>
      <Link
        href={`/products/${product.id}`}
        aria-label={product.title}
        className="block"
      >
        <img
          src={product.image_path}
          alt=""
          width={314}
          height={314}
          loading="lazy"
          className="mx-auto aspect-square w-full max-w-44 object-contain mix-blend-multiply"
        />
      </Link>
      <Link
        className="line-clamp-2 min-h-10 text-sm leading-5 font-medium hover:text-[#1477a5]"
        href={`/products/${product.id}`}
      >
        {product.title}
      </Link>
      <Price product={product} />
    </article>
  );
}

export function ProductGrid({
  items,
  className,
}: {
  items: Product[];
  className?: string;
}) {
  if (!items.length) return <CatalogMessage empty="No products to show." />;
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4",
        className,
      )}
    >
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export function CatalogHighlights() {
  const products = useCatalog((state) => state.products);
  return <ProductGrid items={products.slice(0, 4)} />;
}
