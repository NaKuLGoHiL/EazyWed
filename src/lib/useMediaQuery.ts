"use client";

import { useSyncExternalStore } from "react";

/** True while the media query matches. Server render (and first paint) is false. */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Big scroll-driven effects run only on wide screens with motion allowed. */
export const SCROLL_FX_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/** Pinned (sticky, full-screen) effects also need a tall enough window to fit their content. */
export const PINNED_FX_QUERY = `${SCROLL_FX_QUERY} and (min-height: 700px)`;
