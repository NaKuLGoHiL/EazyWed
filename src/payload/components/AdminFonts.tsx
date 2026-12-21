"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin", "latin-ext"], style: ["normal", "italic"] });

/** Gives the admin the website's typeface (picked up by custom.scss). */
export default function AdminFonts({ children }: { children?: ReactNode }) {
  return (
    <>
      <style>{`:root{--ew-serif:${jakarta.style.fontFamily};--ew-sans:${jakarta.style.fontFamily};}`}</style>
      {children}
    </>
  );
}
