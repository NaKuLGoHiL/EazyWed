"use client";

import Link from "next/link";
import { ViewTransition, useRef, useState } from "react";
import { m, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import type { Service } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { ServiceArt } from "@/components/ui/ServiceArt";
import { PINNED_FX_QUERY, useMediaQuery } from "@/lib/useMediaQuery";

/**
 * Service cards. On wide screens they stack: each card pins in place while the
 * next slides up over it, and the cards underneath shrink back. On phones and
 * for reduced motion it is a plain list.
 */
export function ServiceStack({ services }: { services: Service[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const fx = useMediaQuery(PINNED_FX_QUERY);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Phones: a swipeable row; tracks which card is centred for the dots
  const [active, setActive] = useState(0);
  const onSwipe = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    setActive(Math.round(el.scrollLeft / (card.offsetWidth + 12)));
  };

  return (
    <>
    <div
      ref={ref}
      onScroll={fx ? undefined : onSwipe}
      className={
        fx
          ? "relative mt-6"
          : "-mx-[clamp(1rem,0.5rem+2.5vw,2.5rem)] mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-[clamp(1rem,0.5rem+2.5vw,2.5rem)] px-[clamp(1rem,0.5rem+2.5vw,2.5rem)] pb-2 [scrollbar-width:none] md:mx-0 md:mt-14 md:grid md:snap-none md:gap-6 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
      }
    >
      {services.map((s, i) => (
        <StackCard
          key={s.slug}
          service={s}
          index={i}
          total={services.length}
          progress={scrollYProgress}
          fx={fx}
        />
      ))}
    </div>
    {!fx && (
      <div className="mt-5 flex items-center justify-center gap-2 md:hidden" aria-hidden>
        {services.map((s, i) => (
          <span
            key={s.slug}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-wine" : "w-1.5 bg-ink/20"}`}
          />
        ))}
      </div>
    )}
    </>
  );
}

function StackCard({
  service: s,
  index,
  total,
  progress,
  fx,
}: {
  service: Service;
  index: number;
  total: number;
  progress: MotionValue<number>;
  fx: boolean;
}) {
  const dark = Boolean(s.recommended);
  // Each card shrinks a little more for every card that lands on top of it
  const targetScale = 1 - (total - 1 - index) * 0.05;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const dim = useTransform(progress, [index / total, 1], [0, (total - 1 - index) * 0.12]);

  const card = (
    <m.article
      style={fx ? { scale, marginTop: index * 28 } : undefined}
      className={`group relative grid origin-top overflow-hidden rounded-[var(--radius-frame)] border lg:grid-cols-[0.9fr_1.1fr] ${
        fx ? "min-h-[min(calc(100vh-150px),560px)] shadow-[0_-12px_40px_-20px_rgb(74_20_33/0.25)]" : ""
      } ${dark ? "on-dark border-wine-deep bg-wine-deep text-surface" : "border-hairline bg-surface text-ink"}`}
    >
      <ViewTransition name={`service-art-${s.slug}`} share="morph" default="none">
        <div className="relative overflow-hidden">
          <ServiceArt
            slug={s.slug}
            tone={dark ? "dark" : "light"}
            className="aspect-[16/10] h-full w-full transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:scale-[1.04] lg:aspect-auto"
          />
        </div>
      </ViewTransition>
      {s.recommended && (
        <span className="absolute left-5 top-5 rounded-full bg-surface px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
          Most chosen
        </span>
      )}

      <div className="flex flex-col p-6 md:p-10 lg:p-12">
        <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${dark ? "text-taupe" : "text-graphite"}`}>
          {s.tagline}
        </p>
        <h3 className="mt-3 text-[clamp(1.75rem,1.4rem+1.2vw,2.4rem)] leading-[1.06]">{s.title}</h3>
        <p className="mt-4 flex items-baseline gap-2">
          <span className="text-[2.75rem] font-semibold tracking-[-0.04em] lining">{s.price}</span>
          <span className={`text-sm ${dark ? "text-surface/60" : "text-ink-soft"}`}>{s.priceUnit}</span>
        </p>
        <ul
          className={`mt-5 grid flex-1 content-start gap-3 border-t pt-5 text-[15px] md:grid-cols-2 ${
            dark ? "border-surface/15 text-surface/75" : "border-hairline text-ink-soft"
          }`}
        >
          {s.features.slice(0, 4).map((f) => (
            <li key={f} className="flex gap-3">
              <Check className={`mt-0.5 size-4 shrink-0 ${dark ? "text-taupe" : "text-graphite"}`} strokeWidth={2} />
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button href={s.cta.href} variant={dark ? "light" : "primary"} magnetic={false}>
            {s.cta.label}
          </Button>
          <Link
            href={`/pricing#${s.slug}`}
            className="group/link inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold"
          >
            View details
            <ArrowRight className="size-4 transition-transform duration-500 group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Darkens cards as they sink under the next one */}
      {fx && (
        <m.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-ink" />
      )}
    </m.article>
  );

  if (!fx)
    return (
      <Reveal delay={index * 0.08} className="w-[86%] max-w-[400px] shrink-0 snap-start md:w-auto md:max-w-none [&>article]:h-full">
        {card}
      </Reveal>
    );

  // One screen of scroll per card; the card sticks near the top while the next arrives
  return (
    <div className="sticky top-0 flex h-screen items-center pb-4 pt-[104px]">
      <div className="w-full">{card}</div>
    </div>
  );
}
