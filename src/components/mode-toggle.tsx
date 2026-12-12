"use client";

import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Sun, Moon } from "lucide-react";

export function ModeToggle() {
  const { setTheme } = useTheme();

  return (
    <div className="flex gap-2 text-foreground">
      <Button variant="outline" onClick={() => setTheme("light")}>
        <Sun /> Light
      </Button>

      <Button variant="outline" onClick={() => setTheme("dark")}>
        <Moon /> Dark
      </Button>
    </div>
  );
}
