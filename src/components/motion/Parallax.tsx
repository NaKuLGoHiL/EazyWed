"use client";

import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * Moves its content ±`amount`% while the wrapper crosses the viewport.
 * The content is scaled up slightly so the edges never show.
 */
export function Parallax({
  children,
  amount = 6,
  className,
}: {
  children: ReactNode;
  amount?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`}>
      <m.div
        className="absolute inset-0 will-change-transform"
        style={reduced ? undefined : { y, scale: 1 + (amount * 2.2) / 100 }}
      >
        {children}
      </m.div>
    </div>
  );
}
