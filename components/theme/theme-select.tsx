"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { setTheme, useThemePref, type ThemePref } from "./theme-store";
import { cn } from "@/lib/utils";

const options: { value: ThemePref; label: string; Icon: typeof Sun }[] = [
  { value: "system", label: "System", Icon: Monitor },
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
];

/** Three-way control (system / light / dark) used in the footer. */
export function ThemeSelect() {
  const pref = useThemePref();
  return (
    <div role="radiogroup" aria-label="Color theme" className="inline-flex items-center gap-0.5 rounded-full border border-line p-0.5">
      {options.map(({ value, label, Icon }) => {
        const active = pref === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={() => setTheme(value)}
            className={cn(
              "inline-flex size-7 items-center justify-center rounded-full transition-colors",
              active ? "bg-bg-sunken text-fg" : "text-fg-subtle hover:text-fg",
            )}
          >
            <Icon aria-hidden className="size-3.5" strokeWidth={1.7} />
          </button>
        );
      })}
    </div>
  );
}
