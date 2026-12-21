import { Plus_Jakarta_Sans } from "next/font/google";

/**
 * One family for the whole site: Plus Jakarta Sans. Headings use its heavier
 * weights with tight tracking; body and UI use the regular weights.
 * latin-ext carries the ₹ sign.
 */
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
});

/** Font CSS variables for the public site's <html> element. */
export const fontVariables = jakarta.variable;
