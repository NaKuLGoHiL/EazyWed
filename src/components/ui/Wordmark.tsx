import { site } from "@/content/site";

/** Logo mark: two interlocking rings, Peacock Teal and Antique Gold, with a small diamond. */
export function LogoMark({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const teal = tone === "dark" ? "var(--color-graphite)" : "#ffffff";
  return (
    <svg viewBox="0 0 48 34" fill="none" aria-hidden className={className}>
      <circle cx="18" cy="20" r="11" stroke={teal} strokeWidth="2.2" />
      <circle cx="30" cy="20" r="11" stroke="var(--color-gold)" strokeWidth="2.2" />
      {/* Re-draw the teal ring's right arc on top so the rings interlock */}
      <path d="M28.6 12.2 A11 11 0 0 1 28.6 27.8" stroke={teal} strokeWidth="2.2" />
      <path d="M30 4.6 l-2.6 -2.6 l1.2 -1.6 h2.8 l1.2 1.6 z" fill="var(--color-gold)" transform="translate(0 2)" />
    </svg>
  );
}

/** Logo: ring mark plus the serif wordmark. Used where the white PNG logo would not show. */
export function Wordmark({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const color = tone === "dark" ? "text-ink" : "text-white";
  const accent = tone === "dark" ? "text-graphite" : "text-gold-light";
  return (
    <span className={`inline-flex items-center gap-2.5 leading-none ${color} ${className}`}>
      <LogoMark tone={tone} className="h-8 w-auto shrink-0" />
      <span className="inline-flex flex-col">
        <span className="font-serif text-[27px] font-bold tracking-[-0.01em]">
          Eazy<em className={`font-bold ${accent}`}>Wed</em>
        </span>
        <span className={`mt-0.5 text-[11px] font-medium tracking-[0.04em] ${tone === "dark" ? "text-ink-soft" : "text-white/75"}`}>
          {site.tagline}
        </span>
      </span>
    </span>
  );
}
