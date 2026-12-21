import { site } from "@/content/site";

/** Serif text wordmark. Used where the white PNG logo would not show. */
export function Wordmark({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const color = tone === "dark" ? "text-ink" : "text-surface";
  return (
    <span className={`inline-flex flex-col leading-none ${color} ${className}`}>
      <span className="font-serif text-[25px] font-bold tracking-[-0.05em]">
        Eazy<em className="not-italic font-bold text-wine">Wed</em>
      </span>
      <span className="mt-1 text-[8.5px] font-semibold uppercase tracking-[0.42em] opacity-70">{site.tagline}</span>
    </span>
  );
}
