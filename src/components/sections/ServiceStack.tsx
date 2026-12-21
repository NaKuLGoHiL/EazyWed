"use client";

import Link from "next/link";
import { ViewTransition, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import type { Service } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { ServiceArt } from "@/components/ui/ServiceArt";

/**
 * Service cards: a swipeable row on phones, a plain grid from tablet up
 * (three across on wide screens). No pinned scrolling.
 */
export function ServiceStack({ services }: { services: Service[] }) {
  // Phones: tracks which card is centred for the dots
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
        onScroll={onSwipe}
        className="-mx-[clamp(1rem,0.5rem+2.5vw,2.5rem)] mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-[clamp(1rem,0.5rem+2.5vw,2.5rem)] px-[clamp(1rem,0.5rem+2.5vw,2.5rem)] pb-2 [scrollbar-width:none] md:mx-0 md:mt-10 md:grid md:snap-none md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
      >
        {services.map((s, i) => (
          <Reveal
            key={s.slug}
            delay={i * 0.08}
            className="w-[86%] max-w-[400px] shrink-0 snap-start md:w-auto md:max-w-none [&>article]:h-full"
          >
            <ServiceCard service={s} />
          </Reveal>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-center gap-2 md:hidden" aria-hidden>
        {services.map((s, i) => (
          <span
            key={s.slug}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-wine" : "w-1.5 bg-ink/20"}`}
          />
        ))}
      </div>
    </>
  );
}

function ServiceCard({ service: s }: { service: Service }) {
  const dark = Boolean(s.recommended);

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-[var(--radius-frame)] border ${
        dark ? "on-dark border-wine-deep bg-wine-deep text-surface" : "border-hairline bg-surface text-ink"
      }`}
    >
      <ViewTransition name={`service-art-${s.slug}`} share="morph" default="none">
        <div className="relative overflow-hidden">
          <ServiceArt
            slug={s.slug}
            tone={dark ? "dark" : "light"}
            className="aspect-[16/10] h-full w-full lg:aspect-[16/7] transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:scale-[1.04]"
          />
        </div>
      </ViewTransition>
      {s.recommended && (
        <span className="absolute left-5 top-5 rounded-full bg-surface px-3 py-1 text-[12px] font-semibold tracking-[0.01em] text-ink">
          Recommended
        </span>
      )}

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className={`text-[13px] font-semibold tracking-[0.01em] ${dark ? "text-taupe" : "text-graphite"}`}>
          {s.tagline}
        </p>
        <h3 className="mt-3 text-[clamp(1.6rem,1.4rem+0.8vw,2.1rem)] leading-[1.08]">{s.title}</h3>
        <p className="mt-4 flex items-baseline gap-2">
          <span className="text-[2.5rem] font-semibold tracking-[-0.04em] lining">{s.price}</span>
          <span className={`text-sm ${dark ? "text-surface/60" : "text-ink-soft"}`}>{s.priceUnit}</span>
        </p>
        <ul
          className={`mt-5 grid flex-1 content-start gap-3 border-t pt-5 text-[15px] md:grid-cols-2 lg:grid-cols-1 ${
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
    </article>
  );
}
