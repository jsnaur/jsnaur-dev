"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_PREF, MEDIA, THEME_KEY } from "./theme-script";

export type ThemePref = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((cb) => cb());

function readPref(): ThemePref {
  try {
    const v = window.localStorage.getItem(THEME_KEY);
    if (v === "light" || v === "dark" || v === "system") return v;
  } catch {
    // Storage can throw in private modes; fall through to the default.
  }
  return DEFAULT_PREF;
}

function resolve(pref: ThemePref): ResolvedTheme {
  if (pref !== "system") return pref;
  return window.matchMedia(MEDIA).matches ? "dark" : "light";
}

function apply(pref: ThemePref) {
  const dark = resolve(pref) === "dark";
  const root = document.documentElement;
  root.classList.toggle("dark", dark);
  root.classList.toggle("light", !dark);
  root.style.colorScheme = dark ? "dark" : "light";
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const mq = window.matchMedia(MEDIA);
  // The OS can flip while "system" is selected; re-apply and notify readers.
  const onOs = () => {
    if (readPref() === "system") {
      apply("system");
      emit();
    }
  };
  mq.addEventListener("change", onOs);
  return () => {
    listeners.delete(cb);
    mq.removeEventListener("change", onOs);
  };
}

/**
 * Switch theme. With an origin point and View Transitions support, the new
 * palette grows as a circle from the control that was pressed, so the change
 * reads as caused by that click rather than a page flash.
 */
export function setThemePref(pref: ThemePref, origin?: { x: number; y: number }) {
  const commit = () => {
    try {
      window.localStorage.setItem(THEME_KEY, pref);
    } catch {
      // Not persisted, but still applied for this visit.
    }
    apply(pref);
    emit();
  };

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sameLook = resolve(pref) === resolve(readPref());
  if (!origin || reduced || sameLook || !("startViewTransition" in document)) {
    commit();
    return;
  }

  const { x, y } = origin;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const vt = document.startViewTransition(commit);
  vt.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        {
          duration: 560,
          easing: "cubic-bezier(0.32, 0.72, 0, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    .catch(() => {});
}

export function useThemePref(): ThemePref {
  return useSyncExternalStore(subscribe, readPref, () => DEFAULT_PREF);
}

export function useResolvedTheme(): ResolvedTheme {
  return useSyncExternalStore(
    subscribe,
    () => resolve(readPref()),
    () => (DEFAULT_PREF === "system" ? "dark" : DEFAULT_PREF),
  );
}
