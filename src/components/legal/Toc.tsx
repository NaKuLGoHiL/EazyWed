"use client";

import { m } from "motion/react";
import { useEffect, useState } from "react";

/** Sticky table of contents that highlights the section being read. */
export function Toc({ headings }: { headings: { id: string; text: string }[] }) {
  const [active, setActive] = useState(headings[0]?.id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [headings]);

  return (
    <nav aria-label="On this page">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze">On this page</p>
      <ul className="mt-5 space-y-1 border-l border-hairline">
        {headings.map((h) => {
          const isActive = h.id === active;
          return (
            <li key={h.id} className="relative">
              {isActive && (
                <m.span
                  layoutId="toc-indicator"
                  className="absolute -left-px top-0 h-full w-0.5 bg-bronze"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
              <a
                href={`#${h.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`block py-1.5 pl-4 text-sm transition-colors duration-300 ${
                  isActive ? "text-cocoa" : "text-cocoa-soft hover:text-cocoa"
                }`}
              >
                {h.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
