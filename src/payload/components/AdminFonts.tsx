"use client";

import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import type { ReactNode } from "react";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
});
const dmSans = DM_Sans({ subsets: ["latin", "latin-ext"], style: ["normal", "italic"] });

/** Gives the admin the website's typefaces (picked up by custom.scss). */
export default function AdminFonts({ children }: { children?: ReactNode }) {
  return (
    <>
      <style>{`:root{--ew-serif:${cormorant.style.fontFamily};--ew-sans:${dmSans.style.fontFamily};}`}</style>
      {children}
    </>
  );
}
