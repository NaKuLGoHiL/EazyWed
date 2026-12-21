import { Fragment } from "react";

/** Phrases taken from the site's own copy (no new claims). */
const phrases = [
  { text: "Bespoke matchmaking", italic: false },
  { text: "founder-led since 2015", italic: true },
  { text: "Family first", italic: false },
  { text: "made in heaven", italic: true },
  { text: "Mumbai", italic: false },
  { text: "biodata in 24–48h", italic: true },
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {phrases.map((p) => (
        <Fragment key={p.text}>
          <span className={`whitespace-nowrap px-6 md:px-10 ${p.italic ? "text-ink-soft/70" : "text-ink"}`}>{p.text}</span>
          <span aria-hidden className="text-[0.45em] text-gold">✦</span>
        </Fragment>
      ))}
    </div>
  );
}

/** Slow editorial ticker between the hero stats and the intro. Pauses on hover; still for reduced motion. */
export function Marquee() {
  return (
    <section aria-label="What we stand for" className="mt-20 overflow-hidden border-y border-hairline py-7 md:mt-28 md:py-9">
      <div className="marquee group flex w-max font-serif text-[clamp(1.6rem,1.15rem+1.8vw,2.75rem)] font-semibold leading-none tracking-[-0.04em] lining">
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
