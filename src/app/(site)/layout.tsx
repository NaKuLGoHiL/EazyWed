import type { Metadata, Viewport } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ContactProvider } from "@/components/layout/ContactProvider";
import { site } from "@/content/site";
import { getSiteSettings, type SiteSettings } from "@/lib/cms";
import { fontVariables } from "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "EazyWed — Bespoke Matchmaking in Mumbai",
    template: "%s | EazyWed",
  },
  description:
    "EazyWed Matrimonial Haven: founder-led, AI-assisted matchmaking in Mumbai by Hemali Manish Shah. Where timeless traditions meet intelligent matchmaking — since 2015.",
  openGraph: {
    type: "website",
    siteName: site.fullName,
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf6f1",
};

function localBusinessJsonLd({ contact, social }: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.fullName,
    url: site.url,
    telephone: contact.phoneHref.replace("tel:", ""),
    email: contact.email,
    foundingDate: String(site.founded),
    founder: { "@type": "Person", name: "Hemali Manish Shah" },
    address: {
      "@type": "PostalAddress",
      // Structured address kept in code; the display address is edited in the admin.
      streetAddress: "Suite 301, Turf View, 63, Dadarkar Compound, Opp. Tardeo Road",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400034",
      addressCountry: "IN",
    },
    sameAs: social.map((s) => s.href),
  };
}

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const settings = await getSiteSettings();
  return (
    <html lang="en" className={`${fontVariables} antialiased`} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        <MotionProvider>
          <ContactProvider contact={settings.contact}>
          <a
            href="#main"
            className="fixed left-4 top-4 z-[80] -translate-y-24 rounded-full bg-ink px-5 py-3 text-sm text-surface transition-transform focus:translate-y-0"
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
          <MobileActionBar />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd(settings)) }}
          />
          <noscript>
            <style>{`[data-reveal],[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
          </noscript>
          </ContactProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
