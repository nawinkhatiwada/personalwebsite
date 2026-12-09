"use client";

import { Moon, Sun } from "lucide-react";
import { setTheme, useResolvedTheme } from "./theme-store";
import { cn } from "@/lib/utils";

/** Compact header toggle: flips between light and dark. */
export function ThemeToggle({ className }: { className?: string }) {
  const theme = useResolvedTheme();
  const next = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={theme ? `Switch to ${next} theme` : "Toggle theme"}
      className={cn(
        "relative inline-flex size-9 items-center justify-center rounded-full text-fg-muted transition-colors hover:bg-bg-sunken hover:text-fg",
        className,
      )}
    >
      <Sun aria-hidden className="size-[17px] scale-100 rotate-0 transition-transform duration-500 dark:scale-0 dark:-rotate-90" strokeWidth={1.6} />
      <Moon aria-hidden className="absolute size-[16px] scale-0 rotate-90 transition-transform duration-500 dark:scale-100 dark:rotate-0" strokeWidth={1.6} />
    </button>
  );
}
