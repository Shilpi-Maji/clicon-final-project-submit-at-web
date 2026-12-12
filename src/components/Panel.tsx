import type { ReactNode } from "react";

export function Panel({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="min-w-0 rounded-sm border border-[#e4e7e9] dark:border-border bg-white dark:bg-card">
      <h2 className="border-b border-[#e4e7e9] dark:border-border px-5 py-4 text-sm font-semibold uppercase">
        {title}
      </h2>
      <div className="p-5">{children}</div>
    </section>
  );
}
