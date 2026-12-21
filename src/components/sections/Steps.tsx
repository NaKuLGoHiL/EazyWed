"use client";

import { m, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { steps } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** "How it works" as a timeline. (The pinned sideways-scrolling version was removed: too much scrolling.) */
export function Steps() {
  return <TimelineSteps />;
}

function TimelineSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const n = steps.items.length;

  return (
    <section className="on-dark bg-wine-deep py-16 text-paper sm:py-20 md:py-24">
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
