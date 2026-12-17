"use client";

import { ReactLenis } from "lenis/react";
import { LazyMotion, MotionConfig, domMax } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT } from "@/lib/motion";

/**
 * Global motion setup:
 * - LazyMotion keeps the animation bundle small (components use `m.*`).
 * - MotionConfig honours the user's reduced-motion setting everywhere.
 * - Lenis gives buttery smooth scrolling (and disables itself for reduced motion).
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.7, ease: EASE_OUT }}>
        <ReactLenis
          root
          options={{
            lerp: 0.1,
            anchors: { offset: -110 },
            stopInertiaOnNavigate: true,
          }}
        >
          {children}
        </ReactLenis>
      </MotionConfig>
    </LazyMotion>
  );
}
