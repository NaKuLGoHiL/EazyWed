/**
 * Stand-in cover for posts without a photo: soft stone gradient, fine rings and the
 * title's first letter in the serif face.
 */
const palettes = [
  ["#fbeee8", "#efcfc6"],
  ["#fbf1e4", "#ecd2ad"],
  ["#f8ece9", "#e3c3c4"],
  ["#f6e6dc", "#dcbca6"],
] as const;

export function CoverArt({ title, className = "" }: { title: string; className?: string }) {
  const [from, to] = palettes[[...title].reduce((n, c) => n + c.charCodeAt(0), 0) % palettes.length];
  return (
    <div
      aria-hidden
      className={`relative isolate overflow-hidden ${className}`}
      style={{ background: `radial-gradient(120% 90% at 20% 10%, ${from} 0%, ${to} 100%)` }}
    >
      <svg className="absolute inset-0 h-full w-full text-surface/50" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
        {[40, 70, 100, 130, 160, 190, 220].map((r, i) => (
          <circle key={r} cx="320" cy="40" r={r} fill="none" stroke="currentColor" strokeWidth={i % 2 ? 0.6 : 1} />
        ))}
      </svg>
      <span className="absolute bottom-[8%] left-[7%] font-serif text-[clamp(4rem,10vw,8rem)] font-bold leading-none text-surface/70">
        {title.trim().charAt(0)}
      </span>
    </div>
  );
}
