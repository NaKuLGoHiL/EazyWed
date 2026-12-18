import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowRight, Check } from "lucide-react";
import { servicesIntro } from "@/content/site";
import { getServices } from "@/lib/cms";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Tilt } from "@/components/motion/Tilt";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceArt } from "@/components/ui/ServiceArt";

export async function Services() {
  const services = await getServices();
  return (
    <section id="services" className="container-page scroll-mt-28 py-28 md:py-36">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading eyebrow={servicesIntro.eyebrow} title={servicesIntro.title} body={servicesIntro.body} />
        <div className="shrink-0">
          <Button href="/pricing" variant="outline" icon={<ArrowRight className="size-4" />}>
            Compare pricing
          </Button>
        </div>
      </div>

      <RevealGroup as="ul" className="mt-16 grid gap-6 lg:grid-cols-3" stagger={0.12}>
        {services.map((s) => (
          <RevealItem as="li" key={s.slug}>
            <Tilt className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-hairline bg-surface transition-shadow duration-500 hover:shadow-[var(--shadow-soft-lg)]">
                <ViewTransition name={`service-art-${s.slug}`} share="morph" default="none">
                  <div className="relative overflow-hidden">
                    <ServiceArt
                      slug={s.slug}
                      className="aspect-[16/10] transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:scale-[1.04]"
                    />
                  </div>
                </ViewTransition>
                {s.recommended && (
                  <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-taupe">
                    Most chosen
                  </span>
                )}

                <div className="flex flex-1 flex-col p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-graphite">{s.tagline}</p>
                  <h3 className="mt-3 font-serif text-[30px] leading-[1.05] text-ink">{s.title}</h3>
                  <p className="mt-4 flex items-baseline gap-2">
                    <span className="font-serif text-4xl font-normal tracking-[-0.03em] text-ink lining">{s.price}</span>
                    <span className="text-sm text-ink-soft">{s.priceUnit}</span>
                  </p>
                  <ul className="mt-6 flex-1 space-y-3 border-t border-hairline pt-6 text-[15px] text-ink-soft">
                    {s.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex gap-3">
                        <Check className="mt-0.5 size-4 shrink-0 text-graphite" strokeWidth={2} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Button href={s.cta.href} magnetic={false}>
                      {s.cta.label}
                    </Button>
                    <Link
                      href={`/pricing#${s.slug}`}
                      className="group/link inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ink"
                    >
                      View details
                      <ArrowRight className="size-4 transition-transform duration-500 group-hover/link:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            </Tilt>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
