"use client";

import Image from "next/image";
import { m } from "motion/react";
import { ArrowRight } from "lucide-react";
import { founder, hero as heroStatic } from "@/content/site";
import type { HomepageContent } from "@/lib/cms";
import { EASE_OUT } from "@/lib/motion";
import { SplitText } from "@/components/motion/SplitText";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { FeatherEye, Mandala } from "@/components/ui/Ornaments";
import { MatchFinder } from "./MatchFinder";
import { PetalFall } from "@/components/fx/PetalFall";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: EASE_OUT, delay },
});

/**
 * Split-screen hero: copy on the left, the photo in a gold-outlined arch on
 * the right, the match search in a white container underneath.
 */
export function Hero({ content }: { content: HomepageContent["hero"] }) {
  const hero = { ...heroStatic, ...content };
  return (
    <section aria-label="Introduction" className="relative isolate overflow-hidden bg-gradient-romantic pt-[76px]">
      {/* Fade the peach gradient into the page colour, so there is no hard edge */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-b from-transparent to-paper" />

      {/* Quiet line-art behind everything */}
      <Mandala className="pointer-events-none absolute -right-40 -top-24 -z-10 hidden w-[640px] text-graphite opacity-[0.07] lg:block" />
      <Mandala className="pointer-events-none absolute -bottom-48 -left-48 -z-10 w-[420px] text-gold opacity-[0.12]" />

      <div className="container-page">
      {/* Grouped into a centred block so copy and photo sit together on wide screens */}
      <div className="mx-auto grid max-w-[1140px] items-center gap-10 pb-6 pt-8 sm:gap-12 sm:pt-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16 lg:pb-8 lg:pt-10">
        {/* Copy */}
        <div>
          <m.div {...fade(0.1)}>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </m.div>

          <SplitText
            as="h1"
            lines={hero.headline}
            trigger="mount"
            delay={0.15}
            className="text-display mt-5 max-w-[17ch] text-ink"
          />

          <m.p className="mt-6 max-w-[34rem] text-[17px] leading-relaxed text-ink-soft sm:text-[19px]" {...fade(0.35)}>
            {hero.body}
          </m.p>

          <m.div className="mt-8 flex flex-wrap items-center gap-3" {...fade(0.45)}>
            <Button href="/register" size="lg" icon={<ArrowRight className="size-4" />}>
              Register now
            </Button>
            <Button href="/#services" variant="outline" size="lg">
              View services
            </Button>
          </m.div>
        </div>

        {/* Photo in an arch with a thin antique-gold outline */}
        <m.div
          className="relative mx-auto w-full max-w-[280px] sm:max-w-[400px] lg:max-w-[420px]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.2 }}
        >
          {/* Soft peach disc and a feather eye, behind the arch */}
          <div aria-hidden className="absolute -right-6 top-10 -z-10 size-[78%] rounded-full bg-peach/70" />
          <FeatherEye className="absolute -left-8 top-6 -z-10 hidden w-14 text-graphite opacity-60 sm:block" />

          {/* Gold outline, offset from the photo like an invitation frame */}
          <div aria-hidden className="absolute -inset-3 rounded-t-[999px] rounded-b-[28px] border border-gold" />

          <div className="relative aspect-[4/5] overflow-hidden lg:aspect-[5/6] rounded-t-[999px] rounded-b-[20px] bg-mist">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 400px, 90vw"
              className="object-cover object-[60%_center]"
            />
            <PetalFall className="z-[1]" />
          </div>

          {/* Founder card, overlapping the arch's lower edge */}
          <m.div
            className="absolute -bottom-6 -left-4 z-10 flex items-center gap-3 rounded-[16px] border border-hairline bg-surface px-4 py-3 shadow-[var(--shadow-soft)] sm:-left-10"
            {...fade(0.55)}
          >
            {/* Face crop of the founder photo */}
            <span
              aria-hidden
              className="size-11 shrink-0 rounded-full border-2 border-gold/60 bg-mist bg-no-repeat"
              style={{
                backgroundImage: `url(${founder.image.src})`,
                backgroundSize: "440% auto",
                backgroundPosition: "29% 45.5%",
              }}
            />
            <span>
              <span className="block text-[14px] font-semibold text-ink">{hero.floatingCard.title}</span>
              <span className="block text-[13px] text-muted">{hero.floatingCard.subtitle}</span>
            </span>
          </m.div>
        </m.div>
        </div>
      </div>

      {/* Quick match search, floating just below the hero */}
      <div className="container-page relative z-10 pb-10 pt-6 lg:pb-12">
        <div className="mx-auto max-w-[1140px]">
          <MatchFinder />
        </div>
      </div>
    </section>
  );
}
