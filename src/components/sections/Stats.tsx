"use client";

import Link from "next/link";
import { m } from "motion/react";
import { ArrowUpRight, CalendarHeart, FileHeart, HeartHandshake, Video } from "lucide-react";
import type { Stat } from "@/content/site";
import { EASE_OUT } from "@/lib/motion";
import { CountUp } from "@/components/motion/CountUp";

const icons = { calendar: CalendarHeart, heart: HeartHandshake, file: FileHeart, video: Video } as const;

export function Stats({ stats }: { stats: Stat[] }) {
  return (
    <section aria-label="EazyWed at a glance" className="container-page mt-5">
      <ul className="-mx-[clamp(1rem,0.5rem+2.5vw,2.5rem)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(1rem,0.5rem+2.5vw,2.5rem)] pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <m.li
            key={stat.label}
            data-reveal
            className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.9 + i * 0.08 }}
          >
            <StatCard stat={stat} inverted={i === stats.length - 1} />
          </m.li>
        ))}
      </ul>
    </section>
  );
}

/** Big for short values ("2015"), smaller for long words so they never spill out of the card. */
function valueSize(stat: Stat) {
  const text = stat.countTo !== undefined ? `${stat.countTo}${stat.suffix ?? ""}` : String(stat.value ?? "");
  const fit = Math.floor(100 / (Math.max(text.length, 4) * 0.58));
  return `min(2.9rem, ${fit}cqi)`;
}

function StatCard({ stat, inverted }: { stat: Stat; inverted: boolean }) {
  const Icon = icons[stat.icon];
  const base = inverted
    ? "on-dark bg-wine-deep text-surface border-wine-deep"
    : "bg-surface text-ink border-hairline hover:shadow-[var(--shadow-soft)]";

  return (
    <div
      className={`@container group relative flex h-full min-h-[148px] flex-col justify-between rounded-[var(--radius-card)] border p-5 transition-[box-shadow,transform] duration-500 ease-[var(--ease-out-quint)] hover:-translate-y-1 ${base}`}
    >
      <div className="flex items-start justify-between">
        <span
          className={`flex size-11 items-center justify-center rounded-xl ${
            inverted ? "bg-surface/10 text-taupe" : "bg-mist/70 text-graphite"
          }`}
        >
          <Icon className="size-5" strokeWidth={1.5} />
        </span>
        {stat.href && (
          <Link
            href={stat.href}
            aria-label={`${stat.label}: book now`}
            className="flex size-11 items-center justify-center rounded-full border border-surface/25 text-surface transition-[background-color,color,transform] duration-500 hover:rotate-45 hover:bg-taupe hover:text-ink"
          >
            <ArrowUpRight className="size-5" strokeWidth={1.6} />
          </Link>
        )}
      </div>
      <div className="mt-5">
        <p className={`text-[13px] ${inverted ? "text-surface/60" : "text-ink-soft"}`}>{stat.label}</p>
        <p
          className="mt-2 font-serif font-semibold leading-none tracking-[-0.035em] lining"
          style={{ fontSize: valueSize(stat) }}
        >
          {stat.countTo !== undefined ? <CountUp to={stat.countTo} suffix={stat.suffix} /> : stat.value}
        </p>
      </div>
    </div>
  );
}
