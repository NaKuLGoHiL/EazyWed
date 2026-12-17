import type { Metadata } from "next";
import { pricingPage, services } from "@/content/site";
import { ButtonLink, PageHeading, PhotoPlaceholder } from "@/components/ui";

export const metadata: Metadata = {
  title: "Pricing",
  description: "EazyWed pricing for the Signature Match Program, matrimonial profile design, and personal consulting & counselling.",
};

export default function PricingPage() {
  return (
    <>
      <PageHeading title={pricingPage.title} />
      <section className="bg-sand px-5 py-16">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-3">
          {services.map((s) => (
            <article key={s.slug} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm">
              <PhotoPlaceholder label={s.title} className="aspect-[3/2]" />
              <div className="flex flex-1 flex-col p-7">
                <h2 className="text-3xl leading-tight">{s.title}</h2>
                <p className="mt-3 text-sm leading-relaxed">{s.pricingDescription}</p>

                <h3 className="mt-6 font-sans text-xs font-semibold uppercase tracking-widest text-rose">Includes</h3>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
                  {s.pricingFeatures.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                {s.extra?.map((e) => (
                  <p key={e} className="mt-3 text-sm">
                    {e}
                  </p>
                ))}

                <h3 className="mt-6 font-sans text-xs font-semibold uppercase tracking-widest text-rose">Best for:</h3>
                <p className="mt-2 flex-1 text-sm">{s.bestFor}</p>

                <div className="mt-8 border-t border-sand pt-6">
                  <p className="font-serif text-2xl font-semibold">{s.pricingPrice}</p>
                  {s.pricingNote && <p className="text-xs text-forest/70">{s.pricingNote}</p>}
                  <div className="mt-5">
                    <ButtonLink href="/register">Register Now</ButtonLink>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
