import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { Check, Info, Lock, MapPin, MessageCircle, UserRound, UsersRound } from "lucide-react";
import { pricingPage } from "@/content/site";
import { getFaqs, getServices } from "@/lib/cms";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { ServiceArt } from "@/components/ui/ServiceArt";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Tilt } from "@/components/motion/Tilt";
import { FaqList } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";

export async function generateMetadata(): Promise<Metadata> {
  const services = await getServices();
  return {
    title: "Pricing",
    description: `Transparent pricing for EazyWed: ${services.map((s) => `${s.title} (${s.price})`).join(", ")}.`,
  };
}

const included = [
  { Icon: UserRound, title: "Personal founder attention", body: "Every journey is overseen by Hemali Manish Shah." },
  { Icon: Lock, title: "Never sold", body: "Your details are never sold or rented to third parties." },
  { Icon: MessageCircle, title: "Updates on WhatsApp", body: "Matches and follow-ups where you already are." },
  { Icon: UsersRound, title: "Family-first", body: "Parents and family are welcome at every step." },
  { Icon: MapPin, title: "Mumbai & online", body: "Meet us in Tardeo, or from anywhere over video." },
];

export default async function PricingPage() {
  const [services, faqs] = await Promise.all([getServices(), getFaqs()]);
  const pricingFaqs = faqs.filter((f) => f.showOnPricing);

  return (
    <>
      <PageHero eyebrow={pricingPage.eyebrow} title={pricingPage.title} body={pricingPage.body} />

      <section className="container-page">
        <RevealGroup as="ul" className="grid items-stretch gap-6 lg:grid-cols-3" stagger={0.1}>
          {services.map((s) => (
            <RevealItem as="li" key={s.slug} className="scroll-mt-32">
              <Tilt className="h-full" max={3}>
                <article
                  id={s.slug}
                  className={`group relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[var(--radius-frame)] ${
                    s.recommended
                      ? "shimmer-border animate-shimmer shadow-[var(--shadow-soft-lg)]"
                      : "border border-hairline bg-surface"
                  }`}
                >
                  <ViewTransition name={`service-art-${s.slug}`} share="morph" default="none">
                    <div className="relative m-2 overflow-hidden rounded-[24px]">
                      <ServiceArt slug={s.slug} tone={s.recommended ? "dark" : "light"} className="aspect-[16/9]" />
                    </div>
                  </ViewTransition>
                  {s.recommended && (
                    <span className="absolute left-6 top-6 rounded-full bg-surface px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
                      Recommended
                    </span>
                  )}
                  <div className="flex flex-1 flex-col px-7 pb-8 pt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-graphite">{s.tagline}</p>
                    <h2 className="mt-3 font-serif text-[32px] leading-[1.05] text-ink">{s.title}</h2>
                    <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{s.description}</p>

                    <p className="mt-7 flex items-baseline gap-2">
                      <span className="font-serif text-5xl font-semibold tracking-[-0.035em] text-ink lining">{s.price}</span>
                      <span className="text-sm text-ink-soft">{s.priceUnit}</span>
                    </p>
                    {s.priceNote && <p className="mt-1 text-xs text-graphite">{s.priceNote}</p>}

                    <ul className="mt-7 flex-1 space-y-3 border-t border-hairline pt-7 text-[15px] text-ink">
                      {[...s.features, ...(s.details ?? [])].map((f) => (
                        <li key={f} className="flex gap-3">
                          <Check className="mt-0.5 size-4 shrink-0 text-graphite" strokeWidth={2} />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 rounded-2xl bg-paper px-4 py-3 text-sm text-ink-soft">
                      <span className="font-semibold text-ink">Best for:</span> {s.bestFor}
                    </p>
                    <div className="mt-7">
                      <Button
                        href={s.cta.href}
                        variant={s.recommended ? "primary" : "dark"}
                        size="lg"
                        magnetic={false}
                        className="w-full"
                      >
                        {s.cta.label}
                      </Button>
                    </div>
                  </div>
                </article>
              </Tilt>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal>
          <p className="mx-auto mt-10 flex max-w-3xl items-start gap-3 rounded-2xl border border-hairline bg-surface px-5 py-4 text-sm text-ink-soft">
            <Info className="mt-0.5 size-4 shrink-0 text-graphite" />
            <span>
              {pricingPage.refundNote}{" "}
              <Link href="/refund-policy" className="font-semibold text-ink underline underline-offset-2">
                Read the policy
              </Link>
            </span>
          </p>
        </Reveal>
      </section>

      <section className="container-page py-28 md:py-36">
        <SectionHeading eyebrow="With every service" title="Everything *included*, always" align="center" />
        <RevealGroup as="ul" className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5" stagger={0.07}>
          {included.map(({ Icon, title, body }) => (
            <RevealItem
              as="li"
              key={title}
              className="rounded-[var(--radius-card)] border border-hairline bg-surface p-6 transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-mist/70 text-graphite">
                <Icon className="size-5" strokeWidth={1.5} />
              </span>
              <h3 className="mt-5 font-serif text-xl text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="container-page pb-20">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="Good to know" title="Pricing *questions*" align="center" />
          <Reveal className="mt-12">
            <FaqList items={pricingFaqs} />
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
