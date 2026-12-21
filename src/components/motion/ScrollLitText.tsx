"use client";

import { m, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, type ElementType } from "react";
import { useMediaQuery, SCROLL_FX_QUERY } from "@/lib/useMediaQuery";

type Token = { word: string; accent: boolean };

/** Splits "*word*" markers into accent tokens, one token per word. */
function tokenize(text: string): Token[] {
  const out: Token[] = [];
  text.split(/(\*[^*]+\*)/).forEach((part) => {
    const accent = part.startsWith("*") && part.endsWith("*");
    part
      .replace(/^\*|\*$/g, "")
      .split(/\s+/)
      .filter(Boolean)
      .forEach((word) => out.push({ word, accent }));
  });
  return out;
}

/**
 * Text that starts faint and lights up word by word as it scrolls through the
 * viewport. Static (fully lit) on small screens and for reduced motion.
 */
export function ScrollLitText({
  text,
  as: Tag = "p",
  className = "",
}: {
  text: string;
  as?: ElementType;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const fx = useMediaQuery(SCROLL_FX_QUERY);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const tokens = tokenize(text);

  return (
    <Tag ref={ref} className={className}>
      {tokens.map((t, i) => (
        <Word key={i} token={t} index={i} total={tokens.length} progress={scrollYProgress} fx={fx} />
      ))}
    </Tag>
  );
}

function Word({
  token,
  index,
  total,
  progress,
  fx,
}: {
  token: Token;
  index: number;
  total: number;
  progress: MotionValue<number>;
  fx: boolean;
}) {
  const start = index / total;
  const opacity = useTransform(progress, [start, Math.min(1, start + 1.5 / total)], [0.14, 1]);
  return (
    <>
      <m.span className={token.accent ? "accent-word" : undefined} style={fx ? { opacity } : undefined}>
        {token.word}
      </m.span>{" "}
    </>
  );
}
