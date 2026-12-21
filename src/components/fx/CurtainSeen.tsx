"use client";

import { useEffect } from "react";

/** Marks the curtain as seen after it plays, so client-side visits to home skip it. */
export function CurtainSeen() {
  useEffect(() => {
    const t = window.setTimeout(() => {
      document.documentElement.classList.add("ew-seen");
      try {
        sessionStorage.setItem("ew-intro", "1");
      } catch {}
    }, 2000);
    return () => window.clearTimeout(t);
  }, []);
  return null;
}
