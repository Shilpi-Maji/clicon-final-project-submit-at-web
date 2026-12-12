import { PackageSearch } from "lucide-react";
import { Action } from "@/components/Action";
import { Breadcrumb } from "@/components/Breadcrumb";
import { container } from "@/lib/classes";

export function MissingPage() {
  return (
    <main>
      <Breadcrumb items={["404"]} />
      <section
        className={`${container} grid justify-items-center gap-4 py-16 text-center`}
      >
        <div className="relative grid size-28 place-items-center rounded-full bg-[#fff2e9] text-[#a34717]">
          <PackageSearch size={60} aria-hidden />
        </div>
        <h1 className="text-3xl font-semibold">404, Page not found</h1>
        <p className="max-w-md text-[#475156] dark:text-muted-foreground">
          The page you’re looking for may have moved or is no longer available.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-2">
          <Action href="/">Go to homepage</Action>
          <Action
            href="/products"
            className="border border-[#fa8232] bg-white dark:bg-card hover:bg-[#fff2e9]"
          >
            Browse products
          </Action>
        </div>
      </section>
    </main>
  );
}
