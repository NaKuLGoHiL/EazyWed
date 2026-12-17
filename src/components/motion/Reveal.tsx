"use client";

import { m, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT, VIEWPORT } from "@/lib/motion";

type Tag = "div" | "section" | "li" | "ul" | "article" | "p" | "span" | "figure";

/** Fades content up when it scrolls into view. */
export function Reveal({
  children,
  as = "div",
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  as?: Tag;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const Component = m[as];
  return (
    <Component
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.7, ease: EASE_OUT, delay }}
    >
      {children}
    </Component>
  );
}

const groupVariants: Variants = {
  hidden: {},
  shown: (stagger: number) => ({ transition: { staggerChildren: stagger } }),
};

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

/** Staggers its <RevealItem> children into view. */
export function RevealGroup({
  children,
  as = "div",
  stagger = 0.08,
  className,
}: {
  children: ReactNode;
  as?: Tag;
  stagger?: number;
  className?: string;
}) {
  const Component = m[as];
  return (
    <Component
      className={className}
      variants={groupVariants}
      custom={stagger}
      initial="hidden"
      whileInView="shown"
      viewport={VIEWPORT}
    >
      {children}
    </Component>
  );
}

export function RevealItem({
  children,
  as = "div",
  className,
}: {
  children: ReactNode;
  as?: Tag;
  className?: string;
}) {
  const Component = m[as];
  return (
    <Component data-reveal className={className} variants={itemVariants}>
      {children}
    </Component>
  );
}
