import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { site } from "@/content/site";

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.fullName,
  url: site.url,
  telephone: "+919224448860",
  email: site.contact.email,
  foundingDate: String(site.founded),
  founder: { "@type": "Person", name: "Hemali Manish Shah" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Suite 301, Turf View, 63, Dadarkar Compound, Opp. Tardeo Road",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "400034",
    addressCountry: "IN",
  },
  sameAs: site.social.map((s) => s.href),
};

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[80] -translate-y-24 rounded-full bg-cocoa px-5 py-3 text-sm text-ivory transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <WhatsAppFab />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <noscript>
        <style>{`[data-reveal],[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
      </noscript>
    </>
  );
}
