import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Lock } from "lucide-react";
import { registerPage } from "@/content/site";
import { getServices } from "@/lib/cms";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { RegisterForm } from "@/components/forms/RegisterForm";
import { FormSkeleton } from "@/components/forms/FormSkeleton";

export const metadata: Metadata = {
  title: "Register",
  description: "Register with EazyWed Matrimonial Haven and begin a personal, founder-led matchmaking journey.",
};

const next = [
  { title: "We review your details", body: "Our team reads every registration personally." },
  { title: "A conversation with you", body: "We call to understand you, your family and what matters most." },
  { title: "Curated matches begin", body: "Hand-reviewed biodata arrive on WhatsApp, with daily follow-ups." },
];

export default async function RegisterPage() {
  const services = await getServices();
  const signature = services.find((s) => s.recommended) ?? services[0];

  return (
    <>
      <PageHero eyebrow={registerPage.eyebrow} title={registerPage.title} body={registerPage.body} />

      <section className="container-page pb-10">
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.6fr]">
          <Reveal className="space-y-6 lg:sticky lg:top-28">
            <div className="rounded-[var(--radius-frame)] bg-cocoa p-8 text-ivory sm:p-10">
              <h2 className="font-serif text-3xl">What happens next</h2>
              <ol className="mt-8 space-y-6">
                {next.map((n, i) => (
                  <li key={n.title} className="flex gap-4">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-gold/40 font-serif text-gold">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-serif text-xl">{n.title}</span>
                      <span className="mt-1 block text-sm text-ivory/60">{n.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-[var(--radius-card)] border border-hairline bg-ivory p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze">{signature.shortTitle}</p>
              <p className="mt-2 flex items-baseline gap-2">
                <span className="font-serif text-4xl font-semibold text-cocoa">{signature.price}</span>
                <span className="text-sm text-cocoa-soft">{signature.priceUnit}</span>
              </p>
              <p className="mt-2 text-sm text-cocoa-soft">
                {signature.priceNote && `${signature.priceNote}. `}
                <Link href="/pricing" className="font-semibold text-cocoa underline underline-offset-2">
                  See all services
                </Link>
              </p>
              <p className="mt-5 flex items-center gap-2 border-t border-hairline pt-5 text-xs text-cocoa-soft">
                <Lock className="size-3.5 text-bronze" /> Your details stay private and are never sold.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Suspense fallback={<FormSkeleton />}>
              <RegisterForm services={services.map(({ slug, shortTitle, price }) => ({ slug, shortTitle, price }))} />
            </Suspense>
          </Reveal>
        </div>
      </section>
    </>
  );
}
