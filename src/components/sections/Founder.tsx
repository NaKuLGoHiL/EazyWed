"use client";

import Image from "next/image";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { founder as founderStatic } from "@/content/site";
import { EASE_OUT, VIEWPORT } from "@/lib/motion";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";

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
    <section id="about" ref={ref} className="scroll-mt-28 overflow-hidden bg-ivory py-28 md:py-36">
      <div className="container-page grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        {/* Arch portrait */}
        <div className="relative mx-auto w-full max-w-[420px]">
          <m.div
            className="relative aspect-[3/4.2] overflow-hidden bg-sand"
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
          {/* Decorative ring + name tag */}
          <div
            aria-hidden
            className="absolute -left-6 -top-6 -z-0 size-28 rounded-full border border-gold/40 md:-left-10 md:-top-10 md:size-36"
          />
          <Reveal
            delay={0.3}
            className="absolute -bottom-6 -right-2 rounded-2xl border border-hairline bg-ivory px-5 py-4 shadow-[var(--shadow-warm-lg)] md:-right-10"
          >
            <p className="font-serif text-xl italic text-cocoa">{founder.name}</p>
            <p className="text-xs uppercase tracking-[0.2em] text-cocoa-soft">{founder.role}</p>
          </Reveal>
        </div>

        <div>
          <Reveal y={12}>
            <Eyebrow>{founder.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal>
            <h2 className="text-h2 mt-6 text-cocoa">
              Headed by <em className="accent">{founder.name}</em>
            </h2>
          </Reveal>
          {founder.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.08}>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-cocoa-soft">{p}</p>
            </Reveal>
          ))}

          <Reveal delay={0.2}>
            <figure className="mt-10 border-l-2 border-gold/60 pl-6">
              <blockquote lang="gu" className="font-guj text-xl leading-relaxed text-cocoa">
                {founder.gujarati}
              </blockquote>
              <figcaption className="mt-2 text-sm italic text-cocoa-soft">{founder.gujaratiTranslation}</figcaption>
            </figure>
          </Reveal>

          {/* Motto, revealed word by word */}
          <m.div
            className="mt-12"
            initial="hidden"
            whileInView="shown"
            viewport={VIEWPORT}
            transition={{ staggerChildren: 0.18 }}
          >
            <p lang="sa" className="font-deva text-[clamp(2rem,1.5rem+2vw,3rem)] leading-tight text-rose">
              {founder.motto.split(" ").map((word, i) => (
                <m.span
                  key={i}
                  data-reveal
                  className="mr-3 inline-block"
                  variants={{
                    hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
                    shown: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: EASE_OUT } },
                  }}
                >
                  {word}
                </m.span>
              ))}
            </p>
            <m.p
              data-reveal
              className="mt-2 text-xs font-semibold uppercase tracking-[0.5em] text-cocoa-soft"
              variants={{ hidden: { opacity: 0 }, shown: { opacity: 1, transition: { duration: 0.8, delay: 0.3 } } }}
            >
              {founder.mottoEnglish}
            </m.p>
          </m.div>
        </div>
      </div>
    </section>
  );
}
