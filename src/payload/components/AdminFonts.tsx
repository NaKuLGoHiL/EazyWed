"use client";

import { DM_Sans, Fraunces } from "next/font/google";
import type { ReactNode } from "react";

const serif = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz", "SOFT"] });
const sans = DM_Sans({ subsets: ["latin"], axes: ["opsz"] });

/** Gives the admin the website's typefaces (picked up by custom.scss). */
export default function AdminFonts({ children }: { children?: ReactNode }) {
  return (
    <>
      <style>{`:root{--ew-serif:${serif.style.fontFamily};--ew-sans:${sans.style.fontFamily};}`}</style>
      {children}
    </>
  );
}
