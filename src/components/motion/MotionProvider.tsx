"use client";

import { LazyMotion, MotionConfig, domMax } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT } from "@/lib/motion";

/**
 * Global motion setup:
 * - LazyMotion keeps the animation bundle small (components use `m.*`).
 * - MotionConfig honours the user's reduced-motion setting everywhere.
 * Scrolling is the browser's native scrolling (Lenis smooth scroll was removed:
 * it made the page feel slow and long to scroll). Components that call
 * useLenis() fall back to native behaviour when it returns undefined.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.7, ease: EASE_OUT }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
