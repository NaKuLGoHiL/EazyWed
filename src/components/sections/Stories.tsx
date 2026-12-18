import { ArrowRight, Quote } from "lucide-react";
import { stories } from "@/content/site";
import { getTestimonials } from "@/lib/cms";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Shows real testimonials when there are any; otherwise an inviting
 * "your story could be next" card. Placeholders are never rendered.
 */
export async function Stories() {
  const real = await getTestimonials();

  return (
    <section className="container-page py-28 md:py-36">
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
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <SectionHeading eyebrow={stories.eyebrow} title={stories.title} body={stories.body} />
          <Reveal delay={0.15}>
            <figure className="on-dark relative overflow-hidden rounded-[var(--radius-frame)] bg-ink p-10 text-surface md:p-14">
              <Quote className="size-10 text-taupe" strokeWidth={1.1} />
              <blockquote className="mt-6 font-serif text-[clamp(1.5rem,1.2rem+1vw,2.1rem)] leading-snug">
                As we understand the significance of every match made, we have witnessed the joy of countless couples
                finding their soulmates.
              </blockquote>
              <figcaption className="mt-6 text-sm uppercase tracking-[0.2em] text-surface/60">— EazyWed</figcaption>
              <div className="mt-10">
                <Button href="/register" variant="light" icon={<ArrowRight className="size-4" />}>
                  Begin yours
                </Button>
              </div>
              <div aria-hidden className="absolute -bottom-24 -right-24 size-72 rounded-full border border-taupe/20" />
              <div aria-hidden className="absolute -bottom-12 -right-12 size-48 rounded-full border border-taupe/30" />
            </figure>
          </Reveal>
        </div>
      )}
    </section>
  );
}
