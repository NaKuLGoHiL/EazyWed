import { getHomepage } from "@/lib/cms";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Founder } from "@/components/sections/Founder";
import { Services } from "@/components/sections/Services";
import { Stories } from "@/components/sections/Stories";
import { FinalCta } from "@/components/sections/FinalCta";

/**
 * Home page: five sections.
 * 1. Hero (with the stats row)  2. About (founder + why EazyWed)
 * 3. Services  4. Success stories  5. Contact (final call to action)
 * The full FAQ lives on /faq.
 */
export default async function HomePage() {
  const home = await getHomepage();

  return (
    <>
      {/* 1. Hero */}
      <Hero content={home.hero} />
      <Stats stats={home.stats} />

      {/* 2. About */}
      <div className="pt-16 sm:pt-20 md:pt-24">
        <Founder paragraphs={home.founderParagraphs} />
      </div>

      {/* 3. Services */}
      <Services />

      {/* 4. Success stories */}
      <Stories />

      {/* 5. Contact */}
      <div className="pb-16 sm:pb-20 md:pb-24">
        <FinalCta />
      </div>
    </>
  );
}
