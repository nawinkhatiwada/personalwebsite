"use client";

import { useSyncExternalStore } from "react";

export type ThemePref = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

const STORAGE_KEY = "theme";
const media = () => window.matchMedia("(prefers-color-scheme: dark)");

function resolve(pref: ThemePref): ResolvedTheme {
  if (pref === "system") return media().matches ? "dark" : "light";
  return pref;
}

function apply(pref: ThemePref) {
  const root = document.documentElement;
  root.setAttribute("data-theme", resolve(pref));
  root.setAttribute("data-theme-pref", pref);
}

export function setTheme(pref: ThemePref) {
  try {
    if (pref === "system") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, pref);
  } catch {}

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (doc.startViewTransition && !reduce) doc.startViewTransition(() => apply(pref));
  else apply(pref);
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-theme-pref"] });

  // Follow the OS while the preference is "system".
  const mq = media();
  const onSystem = () => {
    if (document.documentElement.getAttribute("data-theme-pref") === "system") apply("system");
  };
  mq.addEventListener("change", onSystem);
  return () => {
    observer.disconnect();
    mq.removeEventListener("change", onSystem);
  };
}

const getPref = () => (document.documentElement.getAttribute("data-theme-pref") as ThemePref) || "system";
const getResolved = () => (document.documentElement.getAttribute("data-theme") as ResolvedTheme) || "light";

/** Server snapshot is null: theme-dependent UI renders neutrally until hydrated. */
export function useThemePref() {
  return useSyncExternalStore(subscribe, getPref, () => null);
}

export function useResolvedTheme() {
  return useSyncExternalStore(subscribe, getResolved, () => null);
}
