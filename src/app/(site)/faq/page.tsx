import type { Metadata } from "next";
import { getFaqs } from "@/lib/cms";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { FaqList } from "@/components/sections/Faq";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about EazyWed's matchmaking, pricing, privacy and process.",
};

export default async function FaqPage() {
  const faqs = await getFaqs();
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Questions, answered"
        body="Can’t find what you’re looking for? We’re a message away."
      />

      <section className="container-page pb-16 sm:pb-20 md:pb-24">
        <Reveal>
          <div className="mx-auto max-w-3xl">
            <FaqList items={faqs} />
            <div className="mt-10">
              <Button href="/contact" variant="outline">
                Ask us anything
              </Button>
            </div>
          </div>
        </Reveal>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
