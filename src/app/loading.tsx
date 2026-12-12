import { container } from "@/lib/classes";

export default function Loading() {
  return (
    <div
      role="status"
      className={`${container} py-10 text-sm text-[#475156] dark:text-muted-foreground`}
    >
      Loading page…
    </div>
  );
}
