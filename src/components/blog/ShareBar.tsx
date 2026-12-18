"use client";

import { Check, Link2, MessageCircle } from "lucide-react";
import { useState } from "react";

/** Share on WhatsApp or copy the link. */
export function ShareBar({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link:", url);
    }
  }

  const btn =
    "inline-flex h-11 items-center gap-2 rounded-full border border-hairline bg-surface/70 px-5 text-sm font-medium text-ink transition-colors duration-300 hover:border-graphite hover:text-graphite";

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="mr-1 text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft">Share</span>
      <a
        className={btn}
        href={`https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle className="size-4" strokeWidth={1.6} /> WhatsApp
      </a>
      <button type="button" className={btn} onClick={copy} aria-live="polite">
        {copied ? <Check className="size-4 text-graphite" /> : <Link2 className="size-4" strokeWidth={1.6} />}
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}
