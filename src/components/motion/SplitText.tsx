"use client";

import { m } from "motion/react";
import { Fragment } from "react";
import { EASE_OUT, VIEWPORT } from "@/lib/motion";
import { parseAccent, stripAccent } from "@/lib/text";

type HeadingTag = "h1" | "h2" | "h3" | "p";

/**
 * Masked text reveal. Each line (or word) slides up from behind a mask.
 *
 * - `lines`: explicit lines (hero) — revealed line by line.
 * - otherwise the text is split into words.
 * Wrap a word in *asterisks* to set it in italic; with `underline`, the
 * italic word gets a gold underline that draws itself in.
 *
 * Screen readers get the plain sentence; the animated copy is aria-hidden.
 */
export function SplitText({
  text,
  lines,
  as = "h2",
  className,
  trigger = "inView",
  delay = 0,
  stagger,
  underline = false,
}: {
  text?: string;
  lines?: string[];
  as?: HeadingTag;
  className?: string;
  trigger?: "mount" | "inView";
  delay?: number;
  stagger?: number;
  underline?: boolean;
}) {
  const Tag = as;
  const source = lines ?? [text ?? ""];
  const plain = source.map(stripAccent).join(" ");
  const byLine = Boolean(lines);
  const step = stagger ?? (byLine ? 0.09 : 0.035);

  const animateProps =
    trigger === "mount"
      ? { initial: "hidden", animate: "shown" }
      : { initial: "hidden", whileInView: "shown", viewport: VIEWPORT };

  let index = 0;

  return (
    <Tag className={className}>
      <span className="sr-only">{plain}</span>
      <m.span aria-hidden className="block" {...animateProps}>
        {source.map((line, li) => {
          const segments = parseAccent(line);

          if (byLine) {
            const i = index++;
            return (
              <span key={li} className="block overflow-hidden pb-[0.08em] -mb-[0.08em] px-[0.1em] -mx-[0.1em]">
                <m.span
                  data-reveal
                  className="block will-change-transform"
                  variants={{
                    hidden: { y: "110%" },
                    shown: { y: "0%", transition: { duration: 1, ease: EASE_OUT, delay: delay + i * step } },
                  }}
                >
                  {segments.map((s, si) =>
                    s.accent ? (
                      <Accent key={si} text={s.text} underline={underline} delay={delay + 0.6 + i * step} />
                    ) : (
                      <Fragment key={si}>{s.text}</Fragment>
                    ),
                  )}
                </m.span>
              </span>
            );
          }

          return (
            <Fragment key={li}>
              {segments.map((s, si) =>
                s.text
                  .split(/(\s+)/)
                  .filter(Boolean)
                  .map((word, wi) => {
                    if (/^\s+$/.test(word)) return <Fragment key={`${si}-${wi}`}> </Fragment>;
                    const i = index++;
                    return (
                      <span
                        key={`${si}-${wi}`}
                        className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] px-[0.08em] -mx-[0.08em] align-top"
                      >
                        <m.span
                          data-reveal
                          className={`inline-block will-change-transform ${s.accent ? "accent italic font-medium" : ""}`}
                          variants={{
                            hidden: { y: "110%" },
                            shown: {
                              y: "0%",
                              transition: { duration: 0.8, ease: EASE_OUT, delay: delay + i * step },
                            },
                          }}
                        >
                          {word}
                        </m.span>
                      </span>
                    );
                  }),
              )}
            </Fragment>
          );
        })}
      </m.span>
    </Tag>
  );
}

function Accent({ text, underline, delay }: { text: string; underline: boolean; delay: number }) {
  return (
    <em className="accent relative inline-block">
      {text}
      {underline && (
        <svg
          className="pointer-events-none absolute -bottom-[0.08em] left-0 h-[0.18em] w-full overflow-visible text-current opacity-35"
          viewBox="0 0 100 10"
          preserveAspectRatio="none"
          aria-hidden
        >
          <m.path
            d="M1 7 C 25 2, 60 2, 99 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              shown: { pathLength: 1, opacity: 1, transition: { duration: 0.9, ease: EASE_OUT, delay } },
            }}
          />
        </svg>
      )}
    </em>
  );
}

/** Static rendering of *accent* text (no animation). */
export function AccentText({ text }: { text: string }) {
  return (
    <>
      {parseAccent(text).map((s, i) =>
        s.accent ? (
          <em key={i} className="accent">
            {s.text}
          </em>
        ) : (
          <Fragment key={i}>{s.text}</Fragment>
        ),
      )}
    </>
  );
}
