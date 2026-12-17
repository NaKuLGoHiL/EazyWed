"use client";

import { Cormorant_Garamond, Manrope } from "next/font/google";
import type { ReactNode } from "react";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"] });
const sans = Manrope({ subsets: ["latin"] });

/** Gives the admin the website's typefaces (picked up by custom.scss). */
export default function AdminFonts({ children }: { children?: ReactNode }) {
  return (
    <>
      <style>{`:root{--ew-serif:${serif.style.fontFamily};--ew-sans:${sans.style.fontFamily};}`}</style>
      {children}
    </>
  );
}
