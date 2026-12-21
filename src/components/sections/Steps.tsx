"use client";

import { m, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { steps } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PINNED_FX_QUERY, useMediaQuery } from "@/lib/useMediaQuery";

/** Wide screens with motion: pinned, sideways-scrolling steps. Otherwise the vertical timeline. */
export function Steps() {
  const fx = useMediaQuery(PINNED_FX_QUERY);
  return fx ? <HorizontalSteps /> : <TimelineSteps />;
}

function HorizontalSteps() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = steps.items.length;
  // Panels are 62vw wide; slide until the last one sits at the left edge
  const x = useTransform(scrollYProgress, [0.05, 0.95], ["0vw", `-${(n - 1) * 62}vw`]);
  const bar = useTransform(scrollYProgress, [0.05, 0.95], [0, 1]);

  return (
    <section ref={ref} className="on-dark relative bg-wine-deep text-paper" style={{ height: `${n * 90 + 60}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="container-page">
          <SectionHeading eyebrow={steps.eyebrow} title={steps.title} tone="light" />
        </div>

        <m.ol style={{ x }} className="mt-14 flex w-max gap-[4vw] pl-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))]">
          {steps.items.map((step, i) => (
            <li
              key={step.title}
              className="relative flex w-[58vw] max-w-[760px] items-end gap-10 rounded-[var(--radius-frame)] border border-surface/12 bg-surface/[0.04] p-12"
            >
              <span className="text-[clamp(7rem,4rem+8vw,13rem)] font-bold leading-[0.78] tracking-[-0.07em] text-gold lining">
                0{i + 1}
              </span>
              <div className="pb-2">
                <h3 className="text-[clamp(1.6rem,1.2rem+1vw,2.25rem)] leading-tight">{step.title}</h3>
                <p className="mt-3 max-w-sm text-[16px] leading-relaxed text-surface/65">{step.body}</p>
              </div>
            </li>
          ))}
        </m.ol>

        <div className="container-page mt-12">
          <div aria-hidden className="h-px w-full bg-surface/15">
            <m.div style={{ scaleX: bar }} className="h-full origin-left bg-gold" />
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const n = steps.items.length;

  return (
    <section className="on-dark bg-wine-deep py-16 text-paper sm:py-24 md:py-36">
      <div className="container-page">
        <SectionHeading eyebrow={steps.eyebrow} title={steps.title} tone="light" align="center" />

        <div ref={ref} className="relative mt-20">
          {/* Progress track: horizontal on desktop, vertical on mobile */}
          <div aria-hidden className="absolute left-[27px] top-0 h-full w-px bg-surface/15 md:hidden">
            <m.div
              className="h-full w-full origin-top bg-gradient-to-b from-paper/80 to-taupe"
              style={reduced ? undefined : { scaleY: progress }}
            />
          </div>
          <div aria-hidden className="absolute inset-x-0 top-[27px] hidden h-px bg-surface/15 md:block">
            <m.div
              className="h-full w-full origin-left bg-gradient-to-r from-paper/80 to-taupe"
              style={reduced ? undefined : { scaleX: progress }}
            />
          </div>

          <ol className="relative grid gap-14 md:grid-cols-3 md:gap-10">
            {steps.items.map((step, i) => (
              <li key={step.title} className="relative flex gap-6 md:flex-col md:gap-8">
                <StepDot index={i} total={n} progress={progress} reduced={Boolean(reduced)} />
                <Reveal delay={i * 0.08}>
                  <h3 className="font-serif text-[32px] leading-none">{step.title}</h3>
                  <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-surface/65">{step.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function StepDot({
  index,
  total,
  progress,
  reduced,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  const at = total === 1 ? 0 : index / (total - 1);
  const fill = useTransform(progress, [Math.max(0, at - 0.12), at + 0.02], [0, 1]);
  return (
    <span className="relative z-10 flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-surface/25 bg-ink font-serif text-xl">
      <m.span
        aria-hidden
        className="absolute inset-0 rounded-full bg-paper"
        style={reduced ? { scale: 1 } : { scale: fill }}
      />
      <span className="relative mix-blend-difference">0{index + 1}</span>
    </span>
  );
}
