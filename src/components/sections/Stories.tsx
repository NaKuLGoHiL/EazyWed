import { ArrowRight, Quote } from "lucide-react";
import { stories } from "@/content/site";
import { getTestimonials } from "@/lib/cms";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Shows real testimonials when there are any; otherwise an inviting
 * "your story could be next" card. Placeholders are never rendered.
 */
export async function Stories() {
  const real = await getTestimonials();

  return (
    <section className="container-page py-16 sm:py-24 md:py-36">
      {real.length > 0 ? (
        <>
          <SectionHeading eyebrow={stories.eyebrow} title="Words from our *families*" align="center" />
          <RevealGroup as="ul" className="mt-16 grid gap-6 md:grid-cols-3">
            {real.map((t) => (
              <RevealItem as="li" key={`${t.name}-${t.quote.slice(0, 24)}`}>
                <figure className="h-full rounded-[var(--radius-card)] border border-hairline bg-surface p-8">
                  <Quote className="size-8 text-clay" strokeWidth={1.2} />
                  <blockquote className="mt-4 font-serif text-xl leading-snug text-ink">{t.quote}</blockquote>
                  <figcaption className="mt-6 text-sm text-ink-soft">
                    {t.name} · {t.date}
                  </figcaption>
                </figure>
              </RevealItem>
            ))}
          </RevealGroup>
        </>
      ) : (
        <div className="text-center">
          <Reveal y={12}>
            <Eyebrow>{stories.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <figure className="relative mx-auto mt-8 max-w-5xl">
              <span
                aria-hidden
                className="pointer-events-none block h-[0.42em] font-serif text-[clamp(4rem,3.5rem+2vw,6rem)] font-bold leading-[0.85] text-ink/15"
              >
                “
              </span>
              <blockquote className="relative font-serif text-[clamp(1.4rem,1.1rem+1.2vw,2.15rem)] font-medium leading-[1.3] tracking-[-0.03em] text-ink">
                As we understand the significance of every match made, we have witnessed the joy of countless couples
                finding their soulmates.
              </blockquote>
              <figcaption className="mt-8 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-ink-soft">
                <span aria-hidden className="h-px w-8 bg-ink/30" />
                EazyWed
                <span aria-hidden className="h-px w-8 bg-ink/30" />
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mx-auto mt-16 flex max-w-5xl flex-col items-center justify-between gap-8 border-t border-hairline pt-10 text-left md:flex-row">
              <div>
                <h2 className="font-serif text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] text-ink">
                  Your story could be <em className="accent">next</em>
                </h2>
                <p className="mt-3 max-w-lg text-[16px] text-ink-soft">{stories.body}</p>
              </div>
              <Button href="/register" icon={<ArrowRight className="size-4" />} className="shrink-0">
                Begin yours
              </Button>
            </div>
          </Reveal>
        </div>
      )}
    </section>
  );
}
