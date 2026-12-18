import { site } from "@/content/site";

/** Serif text wordmark. Used where the white PNG logo would not show. */
export function Wordmark({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const color = tone === "dark" ? "text-ink" : "text-surface";
  return (
    <span className={`inline-flex flex-col leading-none ${color} ${className}`}>
      <span className="font-serif text-[28px] font-medium tracking-[-0.03em]">
        Eazy<em className="font-medium text-graphite">Wed</em>
      </span>
      <span className="mt-1 text-[8.5px] font-semibold uppercase tracking-[0.42em] opacity-70">{site.tagline}</span>
    </span>
  );
}
