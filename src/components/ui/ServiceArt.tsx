import { Gem, MessagesSquare, ScrollText } from "lucide-react";

const art = {
  "signature-match-program": { Icon: Gem, from: "#efe1cc", to: "#d9b98a" },
  "profile-design": { Icon: ScrollText, from: "#f3e6dc", to: "#e1c3ad" },
  "consulting-counselling": { Icon: MessagesSquare, from: "#ebe3d3", to: "#c9b48f" },
} as const;

/**
 * Art-directed stand-in for service photography: warm gradient, fine gold
 * rings and a line icon. TODO(client): replace with real photos.
 */
export function ServiceArt({ slug, className = "" }: { slug: string; className?: string }) {
  const { Icon, from, to } = art[slug as keyof typeof art] ?? art["signature-match-program"];
  return (
    <div
      aria-hidden
      className={`relative isolate overflow-hidden ${className}`}
      style={{ background: `radial-gradient(120% 90% at 20% 10%, ${from} 0%, ${to} 100%)` }}
    >
      <svg className="absolute inset-0 h-full w-full text-ivory/50" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
        {[40, 70, 100, 130, 160, 190].map((r, i) => (
          <circle key={r} cx="300" cy="60" r={r} fill="none" stroke="currentColor" strokeWidth={i % 2 ? 0.6 : 1} />
        ))}
        {[30, 55, 80].map((r) => (
          <circle key={r} cx="70" cy="260" r={r} fill="none" stroke="currentColor" strokeWidth="0.6" />
        ))}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="flex size-20 items-center justify-center rounded-full border border-ivory/60 bg-ivory/30 text-cocoa/70 backdrop-blur-sm transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:scale-110">
          <Icon strokeWidth={1.2} className="size-9" />
        </span>
      </div>
    </div>
  );
}
