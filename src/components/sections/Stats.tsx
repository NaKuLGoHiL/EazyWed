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

function StatCard({ stat, inverted }: { stat: Stat; inverted: boolean }) {
  const Icon = icons[stat.icon];
  const base = inverted
    ? "bg-cocoa text-ivory border-cocoa"
    : "bg-ivory text-cocoa border-hairline hover:shadow-[var(--shadow-warm)]";

  return (
    <div
      className={`group relative flex h-full min-h-[148px] flex-col justify-between rounded-[var(--radius-card)] border p-5 transition-[box-shadow,transform] duration-500 ease-[var(--ease-out-quint)] hover:-translate-y-1 ${base}`}
    >
      <div className="flex items-start justify-between">
        <span
          className={`flex size-11 items-center justify-center rounded-xl ${
            inverted ? "bg-ivory/10 text-gold" : "bg-sand/70 text-bronze"
          }`}
        >
          <Icon className="size-5" strokeWidth={1.5} />
        </span>
        {stat.href && (
          <Link
            href={stat.href}
            aria-label={`${stat.label}: book now`}
            className="flex size-11 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-[background-color,color,transform] duration-500 hover:rotate-45 hover:bg-gold hover:text-cocoa"
          >
            <ArrowUpRight className="size-5" strokeWidth={1.6} />
          </Link>
        )}
      </div>
      <div className="mt-5">
        <p className={`text-[13px] ${inverted ? "text-ivory/60" : "text-cocoa-soft"}`}>{stat.label}</p>
        <p className="mt-1 font-serif text-[34px] font-semibold leading-none tracking-[-0.02em]">
          {stat.countTo !== undefined ? <CountUp to={stat.countTo} suffix={stat.suffix} /> : stat.value}
        </p>
      </div>
    </div>
  );
}
