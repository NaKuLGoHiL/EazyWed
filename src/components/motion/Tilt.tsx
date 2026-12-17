"use client";

import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { PointerEvent, ReactNode } from "react";
import { SPRING_SOFT } from "@/lib/motion";

/** Soft 3D tilt (≤ `max` degrees) and lift on mouse hover. Touch devices get no tilt. */
export function Tilt({ children, max = 4, className }: { children: ReactNode; max?: number; className?: string }) {
  const reduced = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const lift = useSpring(0, SPRING_SOFT);
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), SPRING_SOFT);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), SPRING_SOFT);

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
    lift.set(-4);
  }

  function reset() {
    px.set(0.5);
    py.set(0.5);
    lift.set(0);
  }

  return (
    <div className={className} style={{ perspective: 1200 }}>
      <m.div
        className="h-full"
        style={reduced ? undefined : { rotateX, rotateY, y: lift, transformStyle: "preserve-3d" }}
        onPointerMove={onMove}
        onPointerLeave={reset}
      >
        {children}
      </m.div>
    </div>
  );
}
