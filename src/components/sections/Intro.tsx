import { Sparkles, UserRound, UsersRound } from "lucide-react";
import { intro } from "@/content/site";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Eyebrow } from "@/components/ui/SectionHeading";

const icons = { sparkles: Sparkles, user: UserRound, users: UsersRound } as const;

export function Intro() {
  return (
    <section className="container-page py-28 md:py-36">
      <div className="grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-24">
        <div>
          <Eyebrow>{intro.eyebrow}</Eyebrow>
          <SplitText
            as="h2"
            text={intro.statement}
            className="mt-6 text-[clamp(2.1rem,1.4rem+2.6vw,3.6rem)] leading-[1.08] text-cocoa"
            stagger={0.025}
          />
        </div>

        <RevealGroup as="ul" className="divide-y divide-hairline border-y border-hairline" stagger={0.12}>
          {intro.pillars.map((p, i) => {
            const Icon = icons[p.icon];
            return (
              <RevealItem as="li" key={p.title} className="group flex gap-5 py-7">
                <span className="font-serif text-sm italic text-bronze/70">0{i + 1}</span>
                <div>
                  <h3 className="flex items-center gap-3 font-serif text-2xl text-cocoa">
                    <Icon
                      className="size-5 text-bronze transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
                      strokeWidth={1.4}
                    />
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-cocoa-soft">{p.body}</p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
