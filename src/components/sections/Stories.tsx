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
    <section className="container-page pb-6">
      {real.length > 0 ? (
        <>
          <SectionHeading eyebrow={stories.eyebrow} title="Words from our *families*" align="center" />
          <RevealGroup as="ul" className="mt-10 grid gap-6 md:grid-cols-3">
            {real.map((t) => (
              <RevealItem as="li" key={`${t.name}-${t.quote.slice(0, 24)}`}>
                <figure className="h-full rounded-[var(--radius-card)] border border-hairline bg-surface p-8">
                  <Quote className="size-8 text-blush" strokeWidth={1.2} />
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
        <Reveal>
          <div className="grid items-center gap-10 rounded-[var(--radius-frame)] border border-hairline bg-surface p-7 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14 lg:p-14">
            <figure>
              <Eyebrow>{stories.eyebrow}</Eyebrow>
              <blockquote className="mt-6 font-serif text-[clamp(1.3rem,1.1rem+0.8vw,1.75rem)] font-medium leading-[1.35] tracking-[-0.025em] text-ink">
                “As we understand the significance of every match made, we have witnessed the joy of countless couples
                finding their soulmates.”
              </blockquote>
              <figcaption className="mt-5 text-xs font-semibold uppercase tracking-[0.3em] text-ink-soft">
                EazyWed
              </figcaption>
            </figure>

            <div className="border-t border-hairline pt-8 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
              <h2 className="font-serif text-[clamp(1.6rem,1.3rem+1vw,2.1rem)] leading-tight text-ink">
                Your story could be <em className="accent">next</em>
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{stories.body}</p>
              <Button href="/register" icon={<ArrowRight className="size-4" />} className="mt-7">
                Begin yours
              </Button>
            </div>
          </div>
        </Reveal>
      )}
    </section>
  );
}
