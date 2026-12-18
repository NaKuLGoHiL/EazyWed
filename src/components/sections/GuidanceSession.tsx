import Image from "next/image";
import { CalendarCheck, MessageCircle, Smartphone, Video } from "lucide-react";
import { founderSession } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";

const channelIcons = [Video, Smartphone, MessageCircle];

export function GuidanceSession() {
  return (
    <section className="container-page py-10">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[var(--radius-frame)] border border-hairline bg-[radial-gradient(120%_120%_at_100%_0%,#e6e3dd_0%,#fcfbf9_58%)] px-6 py-14 sm:px-12 md:py-20 lg:px-20">
          <Image
            src="/images/flower.jpg"
            alt=""
            width={498}
            height={382}
            className="pointer-events-none absolute -right-10 bottom-0 -z-10 w-[300px] opacity-50 mix-blend-multiply grayscale [mask-image:radial-gradient(closest-side,black_55%,transparent)] md:w-[440px]"
          />
          <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <Eyebrow>{founderSession.eyebrow}</Eyebrow>
              <SplitText as="h2" text={founderSession.title} className="text-h2 mt-5 max-w-[16ch] text-ink" />
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-soft">{founderSession.body}</p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-8 flex flex-wrap gap-3">
                  {founderSession.channels.map((c, i) => {
                    const Icon = channelIcons[i % channelIcons.length];
                    return (
                      <li
                        key={c}
                        className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/80 px-4 py-2 text-sm text-ink"
                      >
                        <Icon className="size-4 text-graphite" strokeWidth={1.5} />
                        {c}
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            </div>
            <Reveal delay={0.25} className="lg:justify-self-end">
              <Button href={founderSession.cta.href} size="lg" icon={<CalendarCheck className="size-4" />}>
                {founderSession.cta.label}
              </Button>
            </Reveal>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
