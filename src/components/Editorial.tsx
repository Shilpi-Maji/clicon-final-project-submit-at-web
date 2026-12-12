/* eslint-disable @next/next/no-img-element -- Use native image tags for local assets. */
import { SupportRequests } from "./SupportRequests";
import Link from "next/link";
import {
  CalendarDays,
  CircleHelp,
  Headphones,
  MapPin,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";
import { Action } from "@/components/Action";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Panel } from "@/components/Panel";
import { CatalogHighlights } from "@/components/ProductGrid";
import { blueLink, container } from "@/lib/classes";
import { Newsletter } from "@/layouts/user-pannel/Footer";

export const articles = [
  {
    id: "build-a-better-gaming-desk",
    title: "How to build a better gaming desk",
    category: "Gaming",
    date: "Jan 17, 2026",
    imageSrc: "/images/keyboard-and-mouse.png",
    summary:
      "Make room for focused play with the right keyboard, headset, and desktop setup.",
  },
  {
    id: "choose-your-next-laptop",
    title: "What to look for in your next laptop",
    category: "Computers",
    date: "Jan 20, 2026",
    imageSrc: "/images/pro-laptop.png",
    summary:
      "Compare screen size, battery life, and the ports you use every day.",
  },
  {
    id: "everyday-tech-accessories",
    title: "Everyday accessories worth keeping close",
    category: "Accessories",
    date: "Jan 26, 2026",
    imageSrc: "/images/power-bank.png",
    summary:
      "A practical guide to the chargers, cables, and portable gear that earn a place in your bag.",
  },
];

export function NewsGrid({ limit = articles.length }: { limit?: number }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {articles.slice(0, limit).map((article) => (
        <article
          key={article.id}
          className="rounded-sm border border-[#e4e7e9] dark:border-border bg-white dark:bg-card p-4"
        >
          <Link href={`/blog/${article.id}`} aria-label={article.title}>
            <img
              src={article.imageSrc}
              alt=""
              width={314}
              height={314}
              loading="lazy"
              className="aspect-[16/10] w-full rounded-sm bg-white dark:bg-card object-contain p-3"
            />
          </Link>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-[#5f6c72] dark:text-muted-foreground">
            <span className="font-semibold text-[#1477a5]">
              {article.category}
            </span>
            <span className="flex items-center gap-1">
              <CalendarDays size={14} aria-hidden /> {article.date}
            </span>
          </div>
          <h3 className="mt-2 text-lg leading-6 font-semibold">
            <Link href={`/blog/${article.id}`} className="hover:underline">
              {article.title}
            </Link>
          </h3>
          <p className="mt-2 text-sm leading-6 text-[#475156] dark:text-muted-foreground">
            {article.summary}
          </p>
          <Action
            href={`/blog/${article.id}`}
            className="mt-4 h-9 border border-[#fa8232] bg-white dark:bg-card hover:bg-[#fff2e9]"
          >
            Read more
          </Action>
        </article>
      ))}
    </div>
  );
}

export function BlogPage() {
  return (
    <main>
      <Breadcrumb items={["Blog"]} />
      <div className={`${container} grid gap-6 py-10 lg:grid-cols-[235px_1fr]`}>
        <aside className="space-y-4">
          <Panel title="Blog categories">
            <ul className="space-y-3 text-sm">
              {[
                "All articles",
                "Computers",
                "Gaming",
                "Accessories",
                "Buying guides",
              ].map((label) => (
                <li key={label}>{label}</li>
              ))}
            </ul>
          </Panel>
          <Panel title="Popular tags">
            <p className="text-sm leading-7 text-[#475156] dark:text-muted-foreground">
              Laptop · Gaming · Electronics · Home office
            </p>
          </Panel>
        </aside>
        <section>
          <h1 className="mb-5 text-3xl font-semibold">Latest News</h1>
          <NewsGrid />
        </section>
      </div>
    </main>
  );
}

export function BlogArticle({
  article,
}: {
  article: (typeof articles)[number];
}) {
  return (
    <main>
      <Breadcrumb items={["Blog", article.title]} />
      <div
        className={`${container} grid gap-8 py-10 lg:grid-cols-[minmax(0,3fr)_minmax(225px,1fr)]`}
      >
        <article className="min-w-0 space-y-5">
          <img
            src={article.imageSrc}
            alt={article.category + " equipment"}
            width={314}
            height={314}
            loading="lazy"
            className="aspect-[16/10] w-full rounded-sm bg-white dark:bg-card object-contain p-3"
          />
          <p className="text-sm font-semibold text-[#1477a5]">
            {article.category} · {article.date}
          </p>
          <h1 className="text-3xl leading-tight font-semibold sm:text-4xl">
            {article.title}
          </h1>
          <p className="text-lg leading-7 text-[#475156] dark:text-muted-foreground">
            {article.summary}
          </p>
          <p className="leading-7 text-[#475156] dark:text-muted-foreground">
            Think about how your gear fits into your daily routine. List the
            features you rely on most, check that new accessories work with the
            devices you already own, and measure the space you have available
            before you shop.
          </p>
          <blockquote className="border-l-4 border-[#fa8232] bg-[#fff2e9] p-5 leading-7">
            Start with the equipment you use most and build the rest of your
            setup around it.
          </blockquote>
          <h2 className="text-xl font-semibold">Practical buying tips</h2>
          <p className="leading-7 text-[#475156] dark:text-muted-foreground">
            Compare prices against warranty coverage and check what comes in the
            box. Pick a setup you can use comfortably every day, even if your
            work or hobbies change over time.
          </p>
        </article>
        <aside className="self-start">
          <Panel title="Recent posts">
            <ul className="space-y-4 text-sm">
              {articles.map((item) => (
                <li key={item.id}>
                  <Link href={`/blog/${item.id}`} className={blueLink}>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Panel>
        </aside>
      </div>
    </main>
  );
}

export function AboutPage() {
  const values = [
    {
      icon: PackageCheck,
      title: "Fast delivery",
      text: "Order tracking from checkout to your doorstep.",
    },
    {
      icon: ShieldCheck,
      title: "Secure payment",
      text: "Convenient payment options at checkout.",
    },
    {
      icon: Headphones,
      title: "Customer support",
      text: "Help with products, orders, and returns.",
    },
  ];
  return (
    <main>
      <Breadcrumb items={["About Us"]} />
      <div className={`${container} space-y-12 py-12`}>
        <section className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <p className="inline-block rounded-sm bg-[#e4eff4] px-3 py-2 text-sm font-semibold text-[#1b6392]">
              Who we are
            </p>
            <h1 className="mt-4 text-3xl leading-tight font-bold sm:text-4xl">
              Clicon is your destination for consumer electronics.
            </h1>
            <p className="mt-4 leading-7 text-[#475156] dark:text-muted-foreground">
              We bring computers, gaming gear, smartphones, and everyday
              accessories together in one place. Find the right products for
              your home, work, or next project.
            </p>
            <Action href="/products" className="mt-5">
              Explore products
            </Action>
          </div>
          <img
            src="/images/mirrorless-camera.png"
            alt="Mirrorless camera with a zoom lens"
            width={314}
            height={314}
            loading="lazy"
            className="aspect-[16/10] w-full rounded-sm bg-white dark:bg-card object-contain p-3"
          />
        </section>
        <section>
          <h2 className="mb-5 text-center text-2xl font-semibold">
            What you can expect
          </h2>
          <ul className="grid gap-4 sm:grid-cols-3">
            {values.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="rounded-sm border border-[#e4e7e9] dark:border-border p-5"
              >
                <Icon size={26} className="text-[#1477a5]" aria-hidden />
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#475156] dark:text-muted-foreground">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="mb-5 text-2xl font-semibold">
            Explore popular products
          </h2>
          <CatalogHighlights />
        </section>
      </div>
      <Newsletter />
    </main>
  );
}

const helpTopics = [
  ["Track an order", "/track-order", MapPin],
  ["Returns and refunds", "/faq", PackageCheck],
  ["Payment help", "/faq", ShieldCheck],
  ["Frequently asked questions", "/faq", CircleHelp],
] as const;

export function SupportPage() {
  return (
    <main>
      <Breadcrumb items={["Customer Support"]} />
      <section className="bg-[#f2f4f5] dark:bg-muted py-12">
        <div
          className={`${container} grid items-center gap-8 md:grid-cols-[1fr_0.75fr]`}
        >
          <div>
            <p className="mb-3 inline-block rounded-sm bg-[#f3de6d] px-3 py-1 text-sm font-semibold">
              Help Center
            </p>
            <h1 className="text-4xl font-semibold">How can we help you?</h1>
            <p className="mt-3 text-[#475156] dark:text-muted-foreground">
              Get help with orders, payments, products, and your account.
            </p>
            <Action href="/faq" className="mt-5">
              Browse help topics
            </Action>
          </div>
          <img
            src="/images/mirrorless-camera.png"
            alt="Mirrorless camera with a zoom lens"
            width={314}
            height={314}
            loading="lazy"
            className="aspect-[16/10] w-full rounded-sm bg-white dark:bg-card object-contain p-3"
          />
        </div>
      </section>
      <section className={`${container} py-12`}>
        <h2 className="mb-5 text-center text-2xl font-semibold">
          Popular help topics
        </h2>
        <nav
          aria-label="Help topics"
          className="grid grid-cols-2 gap-3 lg:grid-cols-4"
        >
          {helpTopics.map(([label, href, Icon]) => (
            <Link
              href={href}
              key={label}
              className="flex min-h-20 items-center gap-3 rounded-sm border border-[#e4e7e9] dark:border-border p-4 text-sm font-semibold hover:border-[#fa8232]"
            >
              <Icon size={24} className="shrink-0 text-[#1477a5]" aria-hidden />
              {label}
            </Link>
          ))}
        </nav>
      </section>
      <SupportRequests />
    </main>
  );
}

const questions = [
  [
    "How do I track my order?",
    "Open Track Order and find the order ID in your account order history.",
  ],
  [
    "What payment methods do you accept?",
    "The checkout lists the available payment options, currently cash on delivery.",
  ],
  [
    "How can I contact customer support?",
    "Visit Customer Support for email and phone details.",
  ],
  [
    "Where can I see my previous orders?",
    "Open your account dashboard and choose Order History.",
  ],
];

export function FaqPage() {
  return (
    <main>
      <Breadcrumb items={["FAQs"]} />
      <div className={`${container} grid gap-6 py-12 lg:grid-cols-[2fr_1fr]`}>
        <section>
          <h1 className="mb-5 text-2xl font-semibold">
            Frequently Asked Questions
          </h1>
          <dl className="grid gap-3">
            {questions.map(([question, answer], index) => (
              <div
                className="rounded-sm border border-[#e4e7e9] dark:border-border"
                key={question}
              >
                <dt
                  className={`px-5 py-4 font-semibold ${index === 0 ? "bg-[#fa8232]" : "bg-[#f2f4f5] dark:bg-muted"}`}
                >
                  {question}
                </dt>
                <dd className="px-5 py-4 text-sm leading-6 text-[#475156] dark:text-muted-foreground">
                  {answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>
        <aside className="self-start rounded-sm bg-[#fff8db] p-6">
          <MessageCircle size={28} className="text-[#8b3a14]" aria-hidden />
          <h2 className="mt-3 text-xl font-semibold">Still have a question?</h2>
          <p className="mt-2 text-sm leading-6 text-[#475156] dark:text-muted-foreground">
            Our customer support team can help with a specific product or order.
          </p>
          <Action href="/contact" className="mt-4">
            Contact support
          </Action>
        </aside>
      </div>
    </main>
  );
}
