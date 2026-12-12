"use client";

import { useSyncExternalStore } from "react";
import { COVER_CLASS, FLIGHT_CLASS, INTRO_SEEN_KEY } from "@/lib/intro-script";

/** The class on <html> is the source of truth: it exists before React does. */
export type IntroPhase = "cover" | "flight" | "done";

const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function readIntroPhase(): IntroPhase {
  const c = document.documentElement.classList;
  return c.contains(COVER_CLASS) ? "cover" : c.contains(FLIGHT_CLASS) ? "flight" : "done";
}

export function setIntroPhase(phase: IntroPhase) {
  const c = document.documentElement.classList;
  c.toggle(COVER_CLASS, phase === "cover");
  c.toggle(FLIGHT_CLASS, phase === "flight");
  if (phase !== "cover") {
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      // The cover simply shows again next time.
    }
  }
  listeners.forEach((cb) => cb());
}

/** For the cover itself: the server renders it, so it is there on first paint. */
export function useIntroPhase() {
  return useSyncExternalStore(subscribe, readIntroPhase, (): IntroPhase => "cover");
}

/** For the page under the cover: false on the server, so nothing ships held. */
export function useIntroCovering() {
  return useSyncExternalStore(
    subscribe,
    () => readIntroPhase() === "cover",
    () => false,
  );
}
