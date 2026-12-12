/* eslint-disable @next/next/no-img-element -- Use native image tags for local assets. */
"use client";

import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Headphones,
  PackageCheck,
  Trophy,
} from "lucide-react";
import { useEffect, useId, useRef } from "react";
import { create } from "zustand";
import { Action } from "@/components/Action";
import {
  AddToCart,
  CatalogMessage,
  Price,
  ProductGrid,
} from "@/components/ProductGrid";
import { Button } from "@/components/ui/button";
import { categoryLink, formatPrice } from "@/data";
import { useCatalog } from "@/store/useCatalogStore";

import { blueLink, container } from "@/lib/classes";
import { NewsGrid } from "@/components/Editorial";
import { Newsletter } from "@/layouts/user-pannel/Footer";
import type { Category } from "@/types/interface/catalog.interface";

const benefits = [
  {
    icon: PackageCheck,
    title: "Fast delivery",
    description: "Delivery in 24 hours",
  },
  {
    icon: Trophy,
    title: "24 hours return",
    description: "Money-back guarantee",
  },
  {
    icon: CreditCard,
    title: "Cash on delivery",
    description: "Pay when your order arrives",
  },
  {
    icon: Headphones,
    title: "Support 24/7",
    description: "Live contact and message",
  },
];

const useHeroStore = create(() => ({ slide: 0 }));

const useCategorySlider = create(() => ({
  canGoBack: false,
  canGoForward: false,
}));

function updateCategoryArrows(track: HTMLElement) {
  const canGoBack = track.scrollLeft > 1;
  const canGoForward =
    track.scrollLeft + track.clientWidth < track.scrollWidth - 1;
  const previous = useCategorySlider.getState();

  if (
    previous.canGoBack !== canGoBack ||
    previous.canGoForward !== canGoForward
  ) {
    useCategorySlider.setState({ canGoBack, canGoForward });
  }
}

function CategorySlider({ categories }: { categories: Category[] }) {
  const trackId = useId();
  const trackRef = useRef<HTMLUListElement>(null);
  const { canGoBack, canGoForward } = useCategorySlider();
  const categoryCount = categories.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () => updateCategoryArrows(track);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(track);
    return () => observer.disconnect();
  }, [categoryCount]);

  function slide(direction: -1 | 1) {
    const track = trackRef.current;
    const first = track?.children[0];
    const second = track?.children[1];
    if (!track || !first || !second) return;

    const distance =
      second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    track.scrollBy({ left: direction * distance });
  }

  return (
    <section aria-labelledby={`${trackId}-title`}>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-3 sm:relative sm:min-h-11 sm:justify-center">
        <h2
          id={`${trackId}-title`}
          className="text-2xl font-semibold sm:text-3xl"
        >
          Shop with Categories
        </h2>
        {(canGoBack || canGoForward) && (
          <div className="flex gap-2 sm:absolute sm:right-0">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Previous categories"
              aria-controls={trackId}
              disabled={!canGoBack}
              onClick={() => slide(-1)}
              className="size-11 rounded-full border-[#e4e7e9] dark:border-border text-[#1b6392] hover:border-[#fa8232] hover:bg-[#fff2e9] hover:text-[#963d13] motion-reduce:transition-none"
            >
              <ChevronLeft aria-hidden />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Next categories"
              aria-controls={trackId}
              disabled={!canGoForward}
              onClick={() => slide(1)}
              className="size-11 rounded-full border-[#e4e7e9] dark:border-border text-[#1b6392] hover:border-[#fa8232] hover:bg-[#fff2e9] hover:text-[#963d13] motion-reduce:transition-none"
            >
              <ChevronRight aria-hidden />
            </Button>
          </div>
        )}
      </div>
      <ul
        id={trackId}
        ref={trackRef}
        aria-label="Product categories"
        onScroll={(event) => updateCategoryArrows(event.currentTarget)}
        className="-mx-2 grid snap-x snap-mandatory scroll-px-2 auto-cols-[calc((100%_-_0.75rem)_/_2)] grid-flow-col justify-center-safe gap-3 overflow-x-auto px-2 py-3 [scrollbar-width:none] motion-safe:scroll-smooth sm:auto-cols-[calc((100%_-_1.5rem)_/_3)] lg:auto-cols-[calc((100%_-_2.25rem)_/_4)] [&::-webkit-scrollbar]:hidden"
      >
        {categories.map(({ id, name, image_path }) => (
          <li key={id} className="min-w-0 snap-start">
            <Link
              href={categoryLink(id)}
              className="flex h-full flex-col items-center justify-center gap-2 rounded-lg border border-[#e4e7e9] dark:border-border bg-white dark:bg-card p-3 text-center text-sm font-semibold break-words hover:border-[#fa8232] hover:bg-[#fff7f0] hover:text-[#963d13] hover:shadow-sm focus-visible:border-[#fa8232] focus-visible:bg-[#fff7f0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b6392] motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 sm:p-4"
            >
              <img
                src={image_path}
                alt=""
                width={314}
                height={314}
                loading="lazy"
                className="aspect-square w-full max-w-32 object-contain mix-blend-multiply"
              />
              <span className="max-w-full">{name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Home() {
  const { products, categories } = useCatalog();
  const featured = products.filter((product) => product.featured);
  const deals = products.filter((product) => product.old_price !== null);
  const consoleOffer =
    products.find(
      (product) => product.image_path === "/images/xbox-console.png",
    ) ?? featured[0];
  const phone = products.find(
    (product) => product.image_path === "/images/lavender-smartphone.png",
  );
  const earbuds = products.find(
    (product) => product.image_path === "/images/wireless-earbuds.png",
  );
  const slide = useHeroStore((state) => state.slide);
  const offers = [consoleOffer, phone, earbuds].filter(
    (item) => item !== undefined,
  );
  const hero = offers[slide] ?? offers[0];
  const laptop = products.find(
    (product) => product.image_path === "/images/pro-laptop.png",
  );
  const leadDeal = deals[0];
  const computerCategories = categories.filter((category) =>
    /computer|accessor/i.test(category.name),
  );
  const computerProducts = products.filter((product) =>
    computerCategories.some(({ id }) => id === product.category_id),
  );
  const productLists = [
    { heading: "On sale", items: deals },
    {
      heading: "In stock",
      items: products.filter((product) => product.stock > 0),
    },
    { heading: "Featured", items: featured },
    { heading: "New arrivals", items: products },
  ];

  return (
    <main id="store-home">
      <div className={`${container} space-y-14 py-6 sm:space-y-16`}>
        <section
          aria-label="Featured offers"
          className="grid gap-4 lg:grid-cols-[2.05fr_1fr]"
        >
          <article className="relative isolate grid min-h-[340px] items-center overflow-hidden rounded-2xl border border-slate-200 bg-linear-to-br from-[#f6fafb] to-[#dcebf2] dark:border-border dark:from-card dark:to-muted px-6 py-10 sm:min-h-[466px] sm:grid-cols-[1fr_1.08fr] sm:px-10">
            <div className="z-10">
              <p className="flex items-center gap-2 text-sm font-bold uppercase text-[#1477a5]">
                <span className="w-5 border-t-2 border-current" />
                {
                  [
                    "The best place to play",
                    "Mobile essentials",
                    "Personal audio",
                  ][slide]
                }
              </p>
              <h1 className="mt-3 text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
                {hero?.title ?? "Xbox Consoles"}
              </h1>
              <p className="mt-3 max-w-72 leading-6 text-[#475156] dark:text-muted-foreground">
                {hero
                  ? hero.description
                  : "Explore gaming consoles and accessories."}
              </p>
              <Action
                href={hero ? `/products/${hero.id}` : "/products"}
                className="mt-5"
              >
                Shop now
              </Action>
            </div>
            <div className="relative mx-auto mt-4 w-full max-w-[370px] sm:mt-0">
              <img
                src={hero?.image_path ?? "/images/xbox-console.png"}
                alt={hero?.title ?? "Black gaming console and controller"}
                width={314}
                height={314}
                loading="eager"
                className="w-full aspect-square object-contain mix-blend-multiply"
              />
              {hero && (
                <span className="absolute top-[7%] right-[7%] grid size-17 place-items-center rounded-full border-3 border-white bg-[#1477a5] text-base font-bold text-white sm:size-22 sm:text-xl">
                  {formatPrice(hero.price)}
                </span>
              )}
            </div>
            <nav
              aria-label="Featured offer"
              className="absolute bottom-4 left-6 flex gap-1"
            >
              {offers.map((item, index) => (
                <button
                  key={item.id}
                  aria-label={`Show ${item.title}`}
                  aria-pressed={index === slide}
                  onClick={() => useHeroStore.setState({ slide: index })}
                  className="grid size-7 place-items-center"
                >
                  <span
                    className={
                      index === slide
                        ? "h-2 w-5 rounded-full bg-[#1b6392]"
                        : "size-2 rounded-full bg-slate-400"
                    }
                  />
                </button>
              ))}
            </nav>
          </article>
          <aside
            aria-label="More offers"
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1"
          >
            <article className="relative isolate grid min-h-48 grid-cols-[1.1fr_0.9fr] items-center overflow-hidden rounded-2xl bg-[#191c1f] p-5 text-white sm:p-6">
              <div className="z-10">
                <p className="text-xs font-bold uppercase text-[#efd33d]">
                  Mobile
                </p>
                <h2 className="mt-2 text-xl leading-tight font-semibold sm:text-2xl">
                  {phone?.title ?? "New 5G Smartphones"}
                </h2>
                <Action
                  href={phone ? `/products/${phone.id}` : "/products"}
                  className="mt-4 h-9 px-3 text-xs"
                >
                  Shop now
                </Action>
              </div>
              <div className="ml-1 rounded-sm bg-[#eee8f4]">
                <img
                  src="/images/lavender-smartphone.png"
                  alt="Lavender smartphone"
                  width={314}
                  height={314}
                  loading="lazy"
                  className="w-full aspect-square object-contain mix-blend-multiply"
                />
              </div>
            </article>
            <article className="grid min-h-48 grid-cols-2 items-center gap-2 rounded-2xl bg-[#fff1df] dark:bg-muted p-5 sm:p-6">
              <img
                src="/images/wireless-earbuds.png"
                alt="Wireless earbuds in charging case"
                width={314}
                height={314}
                loading="lazy"
                className="w-full aspect-square object-contain mix-blend-multiply"
              />
              <div>
                <h2 className="text-xl leading-tight font-semibold sm:text-2xl">
                  {earbuds?.title ?? "Wireless Earbuds"}
                </h2>
                {earbuds && (
                  <p className="mt-2 font-semibold text-[#1477a5]">
                    {formatPrice(earbuds.price)}
                  </p>
                )}
                <Action
                  href={earbuds ? `/products/${earbuds.id}` : "/products"}
                  className="mt-3 h-9 px-3 text-xs"
                >
                  Shop now
                </Action>
              </div>
            </article>
          </aside>
          <ul
            aria-label="Shopping benefits"
            className="grid grid-cols-2 divide-[#e4e7e9] rounded-sm border border-[#e4e7e9] dark:border-border md:col-span-full md:grid-cols-4 md:divide-x"
          >
            {benefits.map(({ icon: Icon, title, description }) => (
              <li
                className="flex flex-col items-start gap-2 px-4 py-4 sm:flex-row sm:items-center sm:gap-3 sm:px-5"
                key={title}
              >
                <Icon size={29} className="shrink-0" aria-hidden />
                <div>
                  <p className="text-xs font-bold uppercase sm:text-sm">
                    {title}
                  </p>
                  <p className="mt-1 text-xs text-[#5f6c72] dark:text-muted-foreground sm:text-sm">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="best-deals">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 id="best-deals" className="text-2xl font-semibold">
              Best Deals
            </h2>
            <Link href="/products" className={blueLink}>
              Browse all products
              <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          {leadDeal ? (
            <div className="grid gap-3 lg:grid-cols-[1fr_3fr]">
              <article className="relative flex flex-col items-start rounded-sm border border-[#e4e7e9] dark:border-border p-4">
                <Link href={`/products/${leadDeal.id}`} className="w-full">
                  <img
                    src={leadDeal.image_path}
                    alt=""
                    width={314}
                    height={314}
                    loading="lazy"
                    className="mx-auto mb-3 aspect-square w-full max-w-56 object-contain mix-blend-multiply"
                  />
                  <h3 className="my-2 text-lg font-semibold hover:text-[#1477a5]">
                    {leadDeal.title}
                  </h3>
                </Link>
                <Price product={leadDeal} />
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#5f6c72] dark:text-muted-foreground">
                  {leadDeal.description}
                </p>
                <AddToCart product={leadDeal} className="mt-4" />
              </article>
              {deals.length > 1 && <ProductGrid items={deals.slice(1, 9)} />}
            </div>
          ) : (
            <CatalogMessage empty="No deals are available right now." />
          )}
        </section>

        {categories.length ? (
          <CategorySlider categories={categories} />
        ) : (
          <section aria-labelledby="shop-categories">
            <h2
              id="shop-categories"
              className="mb-5 text-center text-2xl font-semibold sm:text-3xl"
            >
              Shop with Categories
            </h2>
            <CatalogMessage empty="No categories have been published yet." />
          </section>
        )}

        <section
          aria-labelledby="featured-products"
          className="grid gap-5 lg:grid-cols-[245px_1fr]"
        >
          <aside className="flex flex-col items-center justify-center rounded-sm bg-[#f3de6d] px-5 py-8 text-center">
            <p className="text-sm font-bold uppercase text-[#93390d]">
              Computer & Accessories
            </p>
            <h2 className="mt-2 text-3xl font-bold">Shop Electronics</h2>
            <p className="mt-2 text-sm">Gear for work, play, and home</p>
            <Action href="/products" className="mt-5">
              Shop now
            </Action>
            <img
              src="/images/keyboard-and-mouse.png"
              alt="Computer keyboard and mouse"
              width={314}
              height={314}
              loading="lazy"
              className="mt-5 w-full max-w-48 aspect-square object-contain mix-blend-multiply"
            />
          </aside>
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 id="featured-products" className="text-2xl font-semibold">
                Featured Products
              </h2>
              <Link href="/products" className={blueLink}>
                Browse all products
                <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
            <ProductGrid
              items={(featured.length ? featured : products).slice(0, 8)}
            />
          </div>
        </section>

        <section
          aria-label="Electronics promotions"
          className="grid gap-4 sm:grid-cols-2"
        >
          {[
            {
              title: "Smart speakers",
              detail: "Room-filling sound from a compact speaker.",
              imageSrc: "/images/smart-speaker.png",
              color: "bg-[#f2f4f5] dark:bg-muted",
            },
            {
              title: "Gaming essentials",
              detail: "Gear up for your next game.",
              imageSrc: "/images/gaming-controller.png",
              color: "bg-[#e4eff4]",
            },
          ].map((offer) => {
            const product = products.find(
              ({ image_path }) => image_path === offer.imageSrc,
            );
            return (
              <article
                key={offer.imageSrc}
                className={`grid grid-cols-2 items-center gap-2 rounded-sm p-5 sm:p-8 ${offer.color}`}
              >
                <div>
                  <h2 className="text-xl font-semibold sm:text-2xl">
                    {offer.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#475156] dark:text-muted-foreground">
                    {offer.detail}
                  </p>
                  <Action
                    href={product ? `/products/${product.id}` : "/products"}
                    className="mt-4"
                  >
                    Shop now
                  </Action>
                </div>
                <img
                  src={offer.imageSrc}
                  alt=""
                  width={314}
                  height={314}
                  loading="lazy"
                  className="mx-auto w-full max-w-48 aspect-square object-contain mix-blend-multiply"
                />
              </article>
            );
          })}
        </section>

        <section aria-labelledby="computer-accessories">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 id="computer-accessories" className="text-2xl font-semibold">
              Computer Accessories
            </h2>
            <Link href="/products" className={blueLink}>
              Browse all products
              <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <ProductGrid items={computerProducts.slice(0, 8)} />
        </section>

        <section
          aria-labelledby="laptop-promotion"
          className="grid items-center rounded-sm bg-[#ffe7d6] dark:bg-muted p-6 sm:grid-cols-[1fr_1fr] sm:px-12"
        >
          <div>
            <p className="text-sm font-bold uppercase text-[#1477a5]">
              Computers
            </p>
            <h2
              id="laptop-promotion"
              className="mt-2 text-3xl font-bold sm:text-4xl"
            >
              {laptop?.title ?? "Pro Laptop"}
            </h2>
            <p className="mt-3 text-[#475156] dark:text-muted-foreground">
              A powerful laptop for work, creativity, and play.
            </p>
            <Action
              href={laptop ? `/products/${laptop.id}` : "/products"}
              className="mt-5"
            >
              Shop now
            </Action>
          </div>
          <img
            src="/images/pro-laptop.png"
            alt="Pro laptop"
            width={314}
            height={314}
            loading="lazy"
            className="mx-auto w-full max-w-72 aspect-square object-contain mix-blend-multiply"
          />
        </section>

        <section
          aria-label="Popular product lists"
          className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >
          {productLists.map(({ heading, items }) => (
            <div key={heading}>
              <h2 className="mb-3 text-sm font-bold uppercase">{heading}</h2>
              <ul className="grid gap-2">
                {items.slice(0, 3).map((product) => (
                  <li
                    key={product.id}
                    className="rounded-sm border border-[#e4e7e9] dark:border-border"
                  >
                    <Link
                      className="grid grid-cols-[65px_1fr] items-center gap-2 p-2 text-sm"
                      href={`/products/${product.id}`}
                    >
                      <img
                        src={product.image_path}
                        alt=""
                        width={314}
                        height={314}
                        loading="lazy"
                        className="w-full aspect-square object-contain mix-blend-multiply"
                      />
                      <span>
                        {product.title}
                        <span className="mt-1 block font-semibold text-[#1477a5]">
                          {formatPrice(product.price)}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </div>

      <section
        aria-labelledby="latest-news"
        className="bg-[#f2f4f5] dark:bg-muted py-12"
      >
        <div className={container}>
          <h2
            id="latest-news"
            className="mb-6 text-center text-3xl font-semibold"
          >
            Latest News
          </h2>
          <NewsGrid limit={3} />
        </div>
      </section>
      <Newsletter />
    </main>
  );
}
