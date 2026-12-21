import { Sparkles, UserRound, UsersRound } from "lucide-react";
import { intro } from "@/content/site";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ScrollLitText } from "@/components/motion/ScrollLitText";
import { Eyebrow } from "@/components/ui/SectionHeading";

const icons = { sparkles: Sparkles, user: UserRound, users: UsersRound } as const;

/** Card looks for the three pillars, in order: dark, stone, light. */
const tones = [
  {
    card: "on-dark bg-wine-deep text-surface border-wine-deep lg:col-span-2",
    icon: "bg-surface/10 text-surface",
    num: "text-surface/40",
    body: "text-surface/70",
  },
  {
    card: "bg-mist/70 text-ink border-hairline lg:col-span-3",
    icon: "bg-surface text-ink",
    num: "text-ink/35",
    body: "text-ink-soft",
  },
  {
    card: "bg-surface text-ink border-hairline lg:col-span-3",
    icon: "bg-mist/70 text-ink",
    num: "text-ink/35",
    body: "text-ink-soft",
  },
];

/** "Why EazyWed" as a bento grid: the statement plus three pillar cards. */
export function Intro() {
  return (
    <section className="container-page py-12 sm:py-16 md:py-20">
      <RevealGroup as="ul" className="grid gap-4 md:gap-5 lg:grid-cols-6" stagger={0.1}>
        <RevealItem
          as="li"
          className="flex flex-col justify-between gap-6 rounded-[var(--radius-frame)] border border-hairline bg-surface p-6 sm:gap-10 sm:p-7 md:p-10 lg:col-span-4"
        >
          <Eyebrow>{intro.eyebrow}</Eyebrow>
          <ScrollLitText
            as="h2"
            text={intro.statement}
            className="max-w-[22ch] text-[clamp(1.75rem,1.25rem+1.9vw,2.85rem)] leading-[1.12] text-ink"
          />
        </RevealItem>

        {intro.pillars.map((p, i) => {
          const Icon = icons[p.icon];
          const t = tones[i % tones.length];
          return (
            <RevealItem
              as="li"
              key={p.title}
              className={`group flex flex-col justify-between gap-6 rounded-[var(--radius-frame)] border p-6 sm:gap-12 sm:p-7 transition-transform duration-500 ease-[var(--ease-out-quint)] hover:-translate-y-1 md:p-9 ${t.card}`}
            >
              <div className="flex items-start justify-between">
                <span
                  className={`flex size-12 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110 ${t.icon}`}
                >
                  <Icon className="size-5" strokeWidth={1.6} />
                </span>
                <span className={`text-sm font-semibold lining ${t.num}`}>0{i + 1}</span>
              </div>
              <div>
                <h3 className="text-[clamp(1.35rem,1.2rem+0.6vw,1.65rem)] leading-tight">{p.title}</h3>
                <p className={`mt-3 max-w-md text-[15px] leading-relaxed ${t.body}`}>{p.body}</p>
              </div>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </section>
  );
}

/** The three "Why EazyWed" pillars on their own, as a row (used inside the About section). */
export function Pillars() {
  return (
    <RevealGroup as="ul" className="grid gap-4 md:grid-cols-3 md:gap-5" stagger={0.1}>
      {intro.pillars.map((p, i) => {
        const Icon = icons[p.icon];
        const t = tones[i % tones.length];
        return (
          <RevealItem
            as="li"
            key={p.title}
            className={`flex flex-col gap-6 rounded-[var(--radius-frame)] border p-6 sm:p-7 ${t.card.replace(/lg:col-span-\d/, "")}`}
          >
            <span className={`flex size-12 items-center justify-center rounded-2xl ${t.icon}`}>
              <Icon className="size-5" strokeWidth={1.6} />
            </span>
            <div>
              <h3 className="text-[clamp(1.25rem,1.15rem+0.4vw,1.45rem)] leading-tight">{p.title}</h3>
              <p className={`mt-3 text-[15px] leading-relaxed ${t.body}`}>{p.body}</p>
            </div>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}
