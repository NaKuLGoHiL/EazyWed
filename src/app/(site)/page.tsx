import { getFaqs, getHomepage } from "@/lib/cms";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Marquee } from "@/components/sections/Marquee";
import { Intro } from "@/components/sections/Intro";
import { Founder } from "@/components/sections/Founder";
import { Services } from "@/components/sections/Services";
import { Steps } from "@/components/sections/Steps";
import { GuidanceSession } from "@/components/sections/GuidanceSession";
import { Stories } from "@/components/sections/Stories";
import { FaqList } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { IntroCurtain } from "@/components/fx/IntroCurtain";

export default async function HomePage() {
  const [home, faqs] = await Promise.all([getHomepage(), getFaqs()]);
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
      <IntroCurtain />
      <Hero content={home.hero} />
      <Stats stats={home.stats} />
      <Marquee />
      <Intro />
      <Founder paragraphs={home.founderParagraphs} />
      <Services />
      <Steps />
      <div className="pt-16 sm:pt-24 md:pt-36">
        <GuidanceSession />
      </div>
      <Stories />

      <section id="faq" className="container-page scroll-mt-28 pb-16 sm:pb-24 md:pb-36">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading eyebrow="FAQ" title="Questions, *answered*" />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-sm text-[16px] text-ink-soft">
                Can’t find what you’re looking for? We’re a message away.
              </p>
              <div className="mt-8">
                <Button href="/contact" variant="outline">
                  Ask us anything
                </Button>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <FaqList items={faqs} />
          </Reveal>
        </div>
      </section>

      <FinalCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
