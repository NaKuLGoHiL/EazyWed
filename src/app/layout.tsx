import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Noto_Serif_Gujarati, Tiro_Devanagari_Hindi } from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { site } from "@/content/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const tiroDeva = Tiro_Devanagari_Hindi({
  variable: "--font-tiro-deva",
  subsets: ["devanagari"],
  weight: "400",
  preload: false,
});

const notoGuj = Noto_Serif_Gujarati({
  variable: "--font-noto-guj",
  subsets: ["gujarati"],
  weight: ["400", "500"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "EazyWed — Bespoke Matchmaking in Mumbai", template: "%s | EazyWed" },
  description:
    "EazyWed Matrimonial Haven: founder-led, AI-assisted matchmaking in Mumbai by Hemali Manish Shah. Where timeless traditions meet intelligent matchmaking — since 2015.",
  openGraph: {
    type: "website",
    siteName: site.fullName,
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6efe6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} ${tiroDeva.variable} ${notoGuj.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
