import Image from "next/image";
import { CalendarCheck, MessageCircle, Smartphone, Video } from "lucide-react";
import { founder, founderSession } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";

const channelIcons = [Video, Smartphone, MessageCircle];

/** Complimentary founder session: copy and booking on the left, Hemali on the right. */
export function GuidanceSession() {
  return (
    <section className="container-page py-10">
      <Reveal>
        <div className="grid overflow-hidden rounded-[var(--radius-frame)] border border-hairline bg-surface lg:grid-cols-[1.35fr_1fr]">
          <div className="flex flex-col justify-center px-6 py-12 sm:px-12 md:py-16 lg:px-16">
            <Eyebrow>{founderSession.eyebrow}</Eyebrow>
            <SplitText as="h2" text={founderSession.title} className="text-h2 mt-5 max-w-[16ch] text-ink" />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink-soft">{founderSession.body}</p>
            </Reveal>
            <Reveal delay={0.2}>
              <ul className="mt-7 flex flex-wrap gap-2.5">
                {founderSession.channels.map((c, i) => {
                  const Icon = channelIcons[i % channelIcons.length];
                  return (
                    <li
                      key={c}
                      className="inline-flex items-center gap-2 rounded-full border border-hairline bg-paper px-4 py-2 text-sm text-ink"
                    >
                      <Icon className="size-4 text-graphite" strokeWidth={1.5} />
                      {c}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
            <Reveal delay={0.25} className="mt-9">
              <Button href={founderSession.cta.href} size="lg" icon={<CalendarCheck className="size-4" />}>
                {founderSession.cta.label}
              </Button>
            </Reveal>
          </div>

          <div className="relative min-h-[340px] lg:min-h-[480px]">
            <Image
              src={founder.image.src}
              alt={founder.image.alt}
              fill
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover object-[40%_68%]"
            />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/60 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 rounded-2xl border border-surface/25 bg-surface/15 px-5 py-4 text-surface backdrop-blur-md">
              <div>
                <p className="text-[15px] font-semibold tracking-[-0.01em]">{founder.name}</p>
                <p className="text-xs text-surface/75">{founder.role}</p>
              </div>
              <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                1 : 1
              </span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
