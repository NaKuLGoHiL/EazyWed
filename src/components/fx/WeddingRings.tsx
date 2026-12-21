"use client";

import { m } from "motion/react";
import { EASE_OUT } from "@/lib/motion";

/** Two interlocking gold rings that draw themselves in, with a sparkle on top. */
export function WeddingRings({ className = "" }: { className?: string }) {
  const draw = (delay: number) => ({
    initial: { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true, amount: 0.6 },
    transition: { pathLength: { duration: 1.6, ease: EASE_OUT, delay }, opacity: { duration: 0.2, delay } },
  });
  return (
    <svg viewBox="0 0 160 100" className={className} aria-hidden fill="none">
      <m.circle cx="60" cy="58" r="32" stroke="currentColor" strokeWidth="3" {...draw(0)} />
      <m.circle cx="100" cy="58" r="32" stroke="currentColor" strokeWidth="3" {...draw(0.35)} />
      {/* Diamond on the second ring */}
      <m.path
        d="M100 26 l-8 -9 l4 -6 h8 l4 6 z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        {...draw(1.1)}
      />
      {[
        [124, 12],
        [86, 8],
      ].map(([x, y], i) => (
        <m.path
          key={i}
          d={`M${x} ${y - 5} L${x + 1.4} ${y - 1.4} L${x + 5} ${y} L${x + 1.4} ${y + 1.4} L${x} ${y + 5} L${x - 1.4} ${y + 1.4} L${x - 5} ${y} L${x - 1.4} ${y - 1.4} Z`}
          fill="currentColor"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: [0, 1.4, 1], opacity: [0, 1, 0.9] }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 1.6 + i * 0.2 }}
          style={{ transformOrigin: `${x}px ${y}px` }}
        />
      ))}
    </svg>
  );
}
