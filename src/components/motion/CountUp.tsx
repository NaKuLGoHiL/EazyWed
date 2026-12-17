"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { EASE_OUT } from "@/lib/motion";

/**
 * Counts up to `to` when scrolled into view. The final value is rendered on
 * the server, so it is correct without JavaScript and for search engines.
 */
export function CountUp({ to, suffix = "", className }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!inView || !el || reduced) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: EASE_OUT,
      onUpdate: (v) => {
        el.textContent = `${Math.round(v).toLocaleString("en-IN")}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduced, to, suffix]);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`}>
      {to.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}
