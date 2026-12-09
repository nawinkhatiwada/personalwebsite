import { clsx, type ClassValue } from "clsx";
import { siteConfig } from "@/data/site";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/** Formats an ISO date (YYYY-MM-DD) deterministically, independent of server locale/time zone. */
export function formatDate(iso: string, style: "long" | "short" = "long") {
  const date = new Date(`${iso.slice(0, 10)}T00:00:00Z`);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: style === "long" ? "long" : "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** "2023-04" → "Apr 2023", "2023" → "2023". */
export function formatMonth(value: string) {
  if (/^\d{4}$/.test(value)) return value;
  const date = new Date(`${value.slice(0, 7)}-01T00:00:00Z`);
  return date.toLocaleDateString("en-US", { year: "numeric", month: "short", timeZone: "UTC" });
}

/**
 * Absolute URL on the canonical domain. Page paths get a trailing slash to
 * match the static export (trailingSlash: true); file paths (with an
 * extension, e.g. /og.png, /writing/rss.xml) are left as they are.
 */
export function absoluteUrl(path = "/") {
  const [pathname, hash = ""] = path.split("#");
  const last = pathname.split("/").pop() ?? "";
  const normalized = pathname.endsWith("/") || last.includes(".") ? pathname : `${pathname}/`;
  return new URL(normalized + (hash ? `#${hash}` : ""), siteConfig.url).toString();
}

export function pad(n: number, width = 2) {
  return String(n).padStart(width, "0");
}
