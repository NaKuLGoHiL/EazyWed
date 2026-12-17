"use client";

import { m } from "motion/react";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { useEffect, useRef } from "react";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";
import { languages, nav } from "@/content/site";

import { EASE_IN_OUT, EASE_OUT } from "@/lib/motion";
import { Wordmark } from "@/components/ui/Wordmark";
import { buttonClasses } from "@/components/ui/Button";
import { useContact } from "@/components/layout/ContactProvider";

/** Full-screen mobile navigation sheet with a focus trap and scroll lock. */
export function MobileMenu({ pathname, onClose }: { pathname: string; onClose: () => void }) {
  const contact = useContact();
  const panel = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    lenis?.stop();
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a, button")?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const focusables = panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [lenis, onClose]);

  return (
    <m.div
      ref={panel}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-[70] flex flex-col bg-cocoa text-ivory"
      initial={{ clipPath: "inset(0% 0% 100% 0% round 0 0 40px 40px)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0% round 0 0 0px 0px)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0% round 0 0 40px 40px)" }}
      transition={{ duration: 0.7, ease: EASE_IN_OUT }}
    >
      <div className="container-page flex h-[84px] items-center justify-between pt-3">
        <Link href="/" onClick={onClose}>
          <Wordmark tone="light" />
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="flex size-11 items-center justify-center rounded-full border border-ivory/20 transition-colors hover:bg-ivory/10"
        >
          <X className="size-5" strokeWidth={1.6} />
        </button>
      </div>

      <nav aria-label="Mobile" className="container-page flex-1 overflow-y-auto pt-8">
        <ul>
          {nav.map((item, i) => {
            const active = item.href === pathname;
            return (
              <li key={item.label} className="overflow-hidden border-b border-ivory/10">
                <m.div
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.25 + i * 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className="group flex items-center justify-between py-4 font-serif text-[40px] leading-none"
                  >
                    <span className={active ? "italic text-gold" : ""}>{item.label}</span>
                    <ArrowUpRight
                      className="size-6 text-ivory/40 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold"
                      strokeWidth={1.4}
                    />
                  </Link>
                </m.div>
              </li>
            );
          })}
        </ul>
        <m.p
          className="mt-6 text-xs tracking-wide text-ivory/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {languages.map((l) => l.label).join(" · ")} — more languages coming soon
        </m.p>
      </nav>

      <m.div
        className="container-page grid grid-cols-2 gap-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.5 }}
      >
        <a
          href={contact.whatsappMessageHref}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses("outline-light", "lg")}
        >
          <MessageCircle className="size-4" strokeWidth={1.6} /> WhatsApp
        </a>
        <Link href="/register" onClick={onClose} className={buttonClasses("primary", "lg")}>
          Register
        </Link>
      </m.div>
    </m.div>
  );
}
