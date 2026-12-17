import { Cormorant_Garamond, Manrope, Noto_Serif_Gujarati, Tiro_Devanagari_Hindi } from "next/font/google";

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

/** Font CSS variables for the public site's <html> element. */
export const fontVariables = `${cormorant.variable} ${manrope.variable} ${tiroDeva.variable} ${notoGuj.variable}`;
