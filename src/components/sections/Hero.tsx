"use client";

import Image from "next/image";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Flower2, Gem, Heart, Sparkles } from "lucide-react";
import { founder, hero as heroStatic } from "@/content/site";
import type { HomepageContent } from "@/lib/cms";
import { EASE_IN_OUT, EASE_OUT } from "@/lib/motion";
import { SplitText } from "@/components/motion/SplitText";
import { SCROLL_FX_QUERY, useMediaQuery } from "@/lib/useMediaQuery";
import { MatchFinder } from "./MatchFinder";
import { PetalFall } from "@/components/fx/PetalFall";

const avatars = [{ Icon: Heart }, { Icon: Gem }, { Icon: Flower2 }, { Icon: Sparkles }];

export function Hero({ content }: { content: HomepageContent["hero"] }) {
  const hero = { ...heroStatic, ...content };
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  // Desktop: the photo starts edge to edge and tucks into the rounded card
  const fx = useMediaQuery(SCROLL_FX_QUERY);
  const tuck = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section ref={ref} aria-label="Introduction" className={fx ? "pt-[92px]" : "container-page pt-[92px]"}>
      {/* Framed hero card. Desktop: full-bleed photo that tucks into the frame on scroll.
          Elsewhere: opens from an inset, rounded rectangle on load. */}
      <m.div
        key={fx ? "fx" : "static"}
        className={`relative isolate h-[calc(100svh-110px)] max-h-[880px] min-h-[600px] overflow-hidden bg-wine-deep md:min-h-[640px] ${
          fx ? "hero-tuck" : "rounded-[var(--radius-frame)]"
        }`}
        style={fx ? ({ "--tuck": tuck } as unknown as React.CSSProperties) : undefined}
        initial={fx ? { opacity: 0 } : { clipPath: "inset(6% 4% 6% 4% round 48px)", scale: 0.96 }}
        animate={fx ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0% round 32px)", scale: 1 }}
        transition={{ duration: fx ? 0.8 : 1.1, ease: EASE_IN_OUT }}
      >
        {/* Photo: slow Ken Burns on load + scroll parallax */}
        <m.div className="absolute inset-0 -z-20" style={reduced ? undefined : { y: imageY }}>
          <m.div
            className="absolute inset-0"
            initial={{ scale: 1.12 }}
            animate={{ scale: 1.02 }}
            transition={{ duration: 1.8, ease: EASE_OUT }}
          >
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              priority
              sizes="(min-width: 1320px) 1240px, 100vw"
              className="object-cover object-[60%_center]"
            />
          </m.div>
        </m.div>

        {/* Readability gradients */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(46_12_22/0.8)_0%,rgb(56_14_26/0.5)_38%,rgb(56_14_26/0.04)_70%)]"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent"
        />

        {/* Falling rose and marigold petals */}
        <PetalFall className="z-[1]" />

        {/* Everything on top of the photo sits in the card's final frame */}
        <div className={fx ? "hero-frame" : "absolute inset-0"}>
        {/* Headline block */}
        <m.div
          className="relative z-10 flex h-full flex-col px-5 pt-8 sm:px-10 sm:pt-14 lg:px-16 lg:pt-20"
          style={reduced ? undefined : { y: contentY }}
        >
          <m.p
            className="inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full border border-surface/20 bg-surface/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-surface/90 backdrop-blur-md sm:text-[11px] sm:tracking-[0.28em]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.35 }}
          >
            <span className="size-1.5 rounded-full bg-taupe" />
            {hero.eyebrow}
          </m.p>

          <SplitText
            as="h1"
            lines={hero.headline}
            trigger="mount"
            delay={0.3}
            className="text-display accent-light mt-6 max-w-[14ch] text-surface"
          />

          <m.p
            className="mt-6 max-w-md text-[15px] leading-relaxed text-surface/80 sm:text-base"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.55 }}
          >
            {hero.body}
          </m.p>
        </m.div>

        {/* Floating glass card */}
        <m.div
          className="absolute right-6 top-6 z-10 hidden w-[260px] rounded-[22px] border border-surface/40 bg-surface/75 p-4 shadow-[var(--shadow-soft-lg)] backdrop-blur-xl md:block lg:right-8 lg:top-8"
          initial={{ opacity: 0, x: 40, rotate: -4 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ type: "spring", stiffness: 160, damping: 22, delay: 0.6 }}
        >
          <div className="flex items-center gap-3">
            {/* Face crop of the founder photo (face sits ~34% across, ~46% down) */}
            <span
              aria-hidden
              className="size-12 shrink-0 rounded-full border-2 border-surface bg-mist bg-no-repeat"
              style={{
                backgroundImage: `url(${founder.image.src})`,
                backgroundSize: "440% auto",
                backgroundPosition: "29% 45.5%",
              }}
            />
            <div>
              <p className="text-[13px] font-semibold text-ink">{hero.floatingCard.title}</p>
              <p className="text-xs text-ink-soft">{hero.floatingCard.subtitle}</p>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1.5 border-t border-hairline pt-3">
            {avatars.map(({ Icon }, i) => (
              <m.span
                key={i}
                className="flex size-7 items-center justify-center rounded-full bg-mist/80 text-graphite"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.85 + i * 0.07 }}
              >
                <Icon className="size-3.5" strokeWidth={1.7} />
              </m.span>
            ))}
            <span className="ml-auto whitespace-nowrap text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ink-soft">Founder-led</span>
          </div>
        </m.div>

        {/* Match finder, docked to the bottom */}
        <div className="absolute inset-x-4 bottom-4 z-20 sm:inset-x-6 sm:bottom-6 lg:inset-x-auto lg:left-1/2 lg:w-[min(920px,calc(100%-64px))] lg:-translate-x-1/2">
          <MatchFinder />
        </div>
        </div>
      </m.div>
    </section>
  );
}
