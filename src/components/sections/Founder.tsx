"use client";

import Image from "next/image";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { founder as founderStatic } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Pillars } from "./Intro";

export function Founder({ paragraphs }: { paragraphs: string[] }) {
  const founder = { ...founderStatic, paragraphs };
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  // The arch opens up as the section scrolls into place
  const inset = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const clipPath = useTransform(inset, (v) => `inset(${v}% ${v}% 0% ${v}% round 999px 999px 28px 28px)`);
  const imageY = useTransform(scrollYProgress, [0, 1], ["8%", "0%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.18, 1.04]);

  return (
    <section id="about" ref={ref} className="scroll-mt-28 overflow-hidden bg-surface py-16 sm:py-20 md:py-24">
      <div className="container-page grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        {/* Arch portrait */}
        <div className="relative mx-auto w-full max-w-[420px]">
          <m.div
            className="relative aspect-[3/4.2] overflow-hidden bg-mist"
            style={reduced ? { clipPath: "inset(0% round 999px 999px 28px 28px)" } : { clipPath }}
          >
            <m.div className="absolute inset-0" style={reduced ? undefined : { y: imageY, scale: imageScale }}>
              <Image
                src={founder.image.src}
                alt={founder.image.alt}
                fill
                sizes="(min-width: 1024px) 420px, 90vw"
                className="object-cover object-[center_42%]"
              />
            </m.div>
          </m.div>
          {/* Name tag */}
          <Reveal
            delay={0.3}
            className="absolute -bottom-6 -right-2 rounded-2xl border border-hairline bg-surface px-5 py-4 shadow-[var(--shadow-soft-lg)] md:-right-10"
          >
            <p className="font-serif text-lg font-semibold tracking-[-0.02em] text-ink">{founder.name}</p>
            <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">{founder.role}</p>
          </Reveal>
        </div>

        <div>
          <Reveal y={12}>
            <Eyebrow>{founder.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal>
            <h2 className="text-h2 mt-6 text-ink">
              Headed by <em className="accent">{founder.name}</em>
            </h2>
          </Reveal>
          {founder.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.08}>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-soft">{p}</p>
            </Reveal>
          ))}

          <Reveal delay={0.2}>
            <figure className="mt-12 border-l border-ink/25 pl-7">
              <blockquote className="font-serif text-[clamp(1.3rem,1.1rem+0.8vw,1.7rem)] font-medium leading-[1.35] tracking-[-0.025em] text-ink">
                “{founder.quote}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-ink-soft">
                <span aria-hidden className="h-px w-8 bg-ink/30" />
                {founder.motto}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>

      {/* Why EazyWed: the three pillars, part of the About section */}
      <div className="container-page mt-16 md:mt-24">
        <Pillars />
      </div>
    </section>
  );
}
