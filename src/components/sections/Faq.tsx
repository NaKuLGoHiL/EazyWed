"use client";

import { AnimatePresence, m } from "motion/react";
import { useId, useState } from "react";
import { Plus } from "lucide-react";
import type { Faq as FaqItem } from "@/content/site";
import { EASE_OUT } from "@/lib/motion";

/** Accordion with smooth height animation. */
export function FaqList({ items, defaultOpen = 0 }: { items: FaqItem[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const id = useId();

  return (
    <ul className="border-t border-hairline">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={item.q} className="border-b border-hairline">
            <h3 className="font-sans">
              <button
                type="button"
                id={`${id}-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span
                  className={`font-serif text-[22px] leading-snug transition-colors duration-300 md:text-[26px] ${
                    isOpen ? "text-graphite" : "text-ink group-hover:text-graphite"
                  }`}
                >
                  {item.q}
                </span>
                <span
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full border transition-[background-color,border-color,color,transform] duration-500 ease-[var(--ease-out-quint)] ${
                    isOpen ? "rotate-45 border-graphite bg-graphite text-surface" : "border-hairline text-ink"
                  }`}
                >
                  <Plus className="size-4" strokeWidth={1.8} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  id={`${id}-a-${i}`}
                  role="region"
                  aria-labelledby={`${id}-q-${i}`}
                  className="overflow-hidden"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                >
                  <p className="max-w-2xl pb-7 pr-14 text-[16px] leading-relaxed text-ink-soft">{item.a}</p>
                </m.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
