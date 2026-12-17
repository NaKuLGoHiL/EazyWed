"use client";

import { AnimatePresence, m } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { languages } from "@/content/site";
import { EASE_OUT } from "@/lib/motion";

/** Language picker. Only English is live; the others are marked "soon". */
export function LanguageChip() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onDown(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Language: English"
        className="flex h-10 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-cocoa-soft transition-colors hover:bg-ivory/70 hover:text-cocoa"
      >
        <Globe className="size-4" strokeWidth={1.5} />
        EN
        <ChevronDown
          className={`size-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          strokeWidth={1.8}
        />
      </button>
      <AnimatePresence>
        {open && (
          <m.ul
            className="absolute right-0 top-full mt-2 w-48 origin-top-right rounded-2xl border border-hairline bg-ivory p-1.5 shadow-[var(--shadow-warm-lg)]"
            initial={{ opacity: 0, scale: 0.95, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -4 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
          >
            {languages.map((l) => (
              <li key={l.code}>
                <button
                  type="button"
                  disabled={!l.available}
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors enabled:hover:bg-cream disabled:cursor-not-allowed disabled:text-cocoa-soft/70"
                >
                  <span>{l.label}</span>
                  {l.available ? (
                    <Check className="size-4 text-bronze" />
                  ) : (
                    <span className="rounded-full bg-sand px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
                      Soon
                    </span>
                  )}
                </button>
              </li>
            ))}
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
