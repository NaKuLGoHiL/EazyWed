"use client";

import { AnimatePresence, m } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { EASE_OUT } from "@/lib/motion";

export type SubmitState = "idle" | "sending" | "sent";

/** Morphs from a labelled pill into a spinner, then a check mark. */
export function SubmitButton({ state, label }: { state: SubmitState; label: string }) {
  const compact = state !== "idle";
  return (
    <m.button
      layout
      type="submit"
      disabled={state !== "idle"}
      aria-live="polite"
      className="relative flex h-[52px] items-center justify-center overflow-hidden rounded-[var(--radius-control)] bg-graphite font-[family-name:var(--font-button)] text-[15px] font-semibold text-white shadow-[0_8px_20px_-10px_rgb(0_77_80/0.45)] transition-colors hover:bg-graphite-dark disabled:cursor-default"
      style={{ width: compact ? 52 : "auto", paddingInline: compact ? 0 : 32 }}
      whileTap={{ scale: 0.97 }}
      transition={{ layout: { duration: 0.45, ease: EASE_OUT } }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {state === "idle" && (
          <m.span
            key="idle"
            className="flex items-center gap-2 whitespace-nowrap"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {label} <ArrowRight className="size-4" />
          </m.span>
        )}
        {state === "sending" && (
          <m.span
            key="sending"
            className="block size-5 rounded-full border-2 border-surface/30 border-t-surface"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1, rotate: 360 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ rotate: { repeat: Infinity, duration: 0.8, ease: "linear" } }}
          >
            <span className="sr-only">Sending</span>
          </m.span>
        )}
        {state === "sent" && (
          <m.span
            key="sent"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
          >
            <Check className="size-6" strokeWidth={2.4} />
            <span className="sr-only">Sent</span>
          </m.span>
        )}
      </AnimatePresence>
    </m.button>
  );
}
