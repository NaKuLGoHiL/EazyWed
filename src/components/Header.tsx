"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { nav, site } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-forest text-sand shadow-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2">
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
          <Image src={site.logo} alt={site.fullName} width={88} height={88} priority />
        </Link>

        <nav className="hidden md:block" aria-label="Main">
          <ul className="flex items-center gap-8 text-sm tracking-wide">
            {nav.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="transition-colors hover:text-rose">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="md:hidden rounded p-2 hover:bg-white/10"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-white/10 md:hidden" aria-label="Mobile">
          <ul className="flex flex-col px-5 py-3">
            {nav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="block py-3 text-base hover:text-rose"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
