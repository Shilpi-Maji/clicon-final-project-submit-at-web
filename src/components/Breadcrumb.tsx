import Link from "next/link";
import { ChevronRight, House } from "lucide-react";
import { container } from "@/lib/classes";
import { cn } from "@/lib/utils";

export function Breadcrumb({ items }: { items: string[] }) {
  return (
    <nav aria-label="Breadcrumb" className="bg-[#f2f4f5] dark:bg-muted">
      <ol
        className={cn(
          container,
          "flex flex-wrap items-center gap-2 py-4 text-sm text-[#5f6c72] dark:text-muted-foreground",
        )}
      >
        <li>
          <Link
            href="/"
            className="inline-flex items-center gap-2 hover:underline"
          >
            <House size={16} aria-hidden /> Home
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={item} className="flex items-center gap-2">
            <ChevronRight size={14} aria-hidden />
            <span
              className={
                index === items.length - 1
                  ? "font-semibold text-[#1477a5]"
                  : undefined
              }
              aria-current={index === items.length - 1 ? "page" : undefined}
            >
              {item}
            </span>
          </li>
        ))}
      </ol>
    </nav>
  );
}
