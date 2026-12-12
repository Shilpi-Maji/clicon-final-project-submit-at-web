"use client";

import type { ComponentProps } from "react";
import { Menu } from "@base-ui/react/menu";
import { cn } from "@/lib/utils";

export const DropdownMenu = Menu.Root;
export const DropdownMenuTrigger = Menu.Trigger;

export function DropdownMenuContent({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Menu.Portal>
      <Menu.Positioner align="start" sideOffset={6} className="z-40">
        <Menu.Popup className="max-h-[min(18rem,var(--available-height))] min-w-44 overflow-auto rounded-md border border-border bg-popover p-1 text-sm text-popover-foreground shadow-lg outline-none">
          {children}
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  );
}

export function DropdownMenuItem({
  className,
  ...props
}: ComponentProps<typeof Menu.Item>) {
  return (
    <Menu.Item
      {...props}
      className={cn(
        "flex min-h-9 cursor-pointer items-center rounded-sm px-3 outline-none data-highlighted:bg-accent",
        className,
      )}
    />
  );
}
