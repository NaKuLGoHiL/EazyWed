import { Cormorant_Garamond, DM_Sans, Poppins } from "next/font/google";

/**
 * Three families, each with one job:
 * - Cormorant Garamond (600/700, with italics): headings and display text.
 * - DM Sans (variable): body copy and UI text.
 * - Poppins (500/600): buttons.
 * latin-ext carries the ₹ sign.
 */
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
});

/** Font CSS variables for the public site's <html> element. */
export const fontVariables = `${cormorant.variable} ${dmSans.variable} ${poppins.variable}`;
