import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Eyebrow } from "./SectionHeading";

/** Top-of-page heading block for inner pages. */
export function PageHero({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <section className="container-page pb-14 pt-40 md:pb-20 md:pt-48">
      <div className="relative">
        <div
          aria-hidden
          className="absolute -right-20 -top-24 -z-10 hidden size-[420px] rounded-full border border-gold/25 md:block"
        />
        <div aria-hidden className="absolute -right-4 -top-8 -z-10 hidden size-[260px] rounded-full border border-gold/20 md:block" />
        <Reveal y={10}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <SplitText as="h1" lines={[title]} trigger="mount" delay={0.1} underline className="text-h1 mt-6 max-w-[18ch] text-cocoa" />
        {body && (
          <Reveal delay={0.25}>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-cocoa-soft">{body}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
