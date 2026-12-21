import type { ElementType } from "react";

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
 * Statement text with "*word*" accents. It used to light up word by word on
 * scroll; that effect was removed, so it now renders fully lit.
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
  return (
    <Tag className={className}>
      {tokenize(text).map((t, i) => (
        <span key={i}>
          <span className={t.accent ? "accent-word" : undefined}>{t.word}</span>{" "}
        </span>
      ))}
    </Tag>
  );
}
