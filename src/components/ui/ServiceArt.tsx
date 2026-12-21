import { Gem, MessagesSquare, ScrollText } from "lucide-react";

const art = {
  "signature-match-program": { Icon: Gem, n: "01", from: "#eef7f4", to: "#cfe6e0" },
  "profile-design": { Icon: ScrollText, n: "02", from: "#fbf7ee", to: "#efe0bf" },
  "consulting-counselling": { Icon: MessagesSquare, n: "03", from: "#fff4ec", to: "#ffdcc8" },
} as const;

/**
 * Art-directed stand-in for service photography: a stone (or graphite, for
 * the recommended service) panel with an oversized numeral, fine
 * rings and a line icon. TODO(client): replace with real photos.
 */
export function ServiceArt({
  slug,
  tone = "light",
  className = "",
}: {
  slug: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const { Icon, n, from, to } = art[slug as keyof typeof art] ?? art["signature-match-program"];
  const dark = tone === "dark";
  return (
    <div
      aria-hidden
      className={`relative isolate overflow-hidden ${className}`}
      style={{
        background: dark
          ? "radial-gradient(120% 100% at 85% 0%, #258a83 0%, #006d6f 45%, #004d50 100%)"
          : `radial-gradient(120% 90% at 20% 10%, ${from} 0%, ${to} 100%)`,
      }}
    >
      <svg
        className={`absolute inset-0 h-full w-full ${dark ? "text-gold/30" : "text-surface/70"}`}
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
      >
        {[40, 70, 100, 130, 160, 190].map((r, i) => (
          <circle key={r} cx="300" cy="60" r={r} fill="none" stroke="currentColor" strokeWidth={i % 2 ? 0.6 : 1} />
        ))}
      </svg>

      {/* Oversized numeral, sitting fully inside the bottom-right corner */}
      <span
        className={`absolute bottom-4 right-5 font-serif text-[clamp(5rem,4rem+4vw,8rem)] font-bold leading-[0.8] tracking-[-0.01em] transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:-translate-y-2 lining ${
          dark ? "text-gold" : "text-wine/85"
        }`}
      >
        {n}
      </span>

      <span
        className={`absolute bottom-5 left-5 flex size-14 items-center justify-center rounded-full border backdrop-blur-sm transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:rotate-12 group-hover:scale-110 ${
          dark ? "border-gold/40 bg-surface/10 text-gold" : "border-surface/70 bg-surface/40 text-wine/80"
        }`}
      >
        <Icon strokeWidth={1.2} className="size-6" />
      </span>
    </div>
  );
}
