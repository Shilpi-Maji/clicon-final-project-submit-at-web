import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const orangeButton =
  "h-11 rounded-sm bg-[#fa8232] px-5 text-sm font-bold tracking-wide text-[#191c1f] hover:bg-[#ef7524]";

type ActionProps = Pick<
  ComponentProps<"button">,
  "onClick" | "disabled" | "type" | "form"
> & {
  children: ReactNode;
  href?: string;
  className?: string;
};

export function Action({
  children,
  href,
  className,
  onClick,
  disabled,
  type = "button",
  form,
}: ActionProps) {
  if (href) {
    return (
      <Link
        href={href}
        className={cn(buttonVariants(), orangeButton, className)}
      >
        {children}
      </Link>
    );
  }

  return (
    <Button
      type={type}
      form={form}
      disabled={disabled ?? (!onClick && type !== "submit")}
      onClick={onClick}
      className={cn(orangeButton, className)}
    >
      {children}
    </Button>
  );
}
