import { DM_Sans, Fraunces } from "next/font/google";

/** Display + headings: variable Fraunces with the optical-size and "soft" axes. */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
});

/** Body + UI. */
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  axes: ["opsz"],
});

/** Font CSS variables for the public site's <html> element. */
export const fontVariables = `${fraunces.variable} ${dmSans.variable}`;
