"use client";

import { AnimatePresence, m, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, MessageCircle } from "lucide-react";
import { nav } from "@/content/site";

import { EASE_OUT } from "@/lib/motion";
import { Button } from "@/components/ui/Button";
import { Wordmark } from "@/components/ui/Wordmark";
import { LanguageChip } from "./LanguageChip";
import { MobileMenu } from "./MobileMenu";
import { useContact } from "@/components/layout/ContactProvider";

const HOME_SECTIONS = ["about", "services", "faq"] as const;

/** Which home-page section is currently in view (for the active-link dot). */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const els = HOME_SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const visible = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
        const current = HOME_SECTIONS.find((id) => visible.get(id)) ?? null;
        setActive(current);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);
  return enabled ? active : null;
}

function isActive(href: string, pathname: string, section: string | null) {
  if (href.startsWith("/#")) return pathname === "/" && section === href.slice(2);
  if (href === "/") return pathname === "/" && section === null;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const contact = useContact();
  const pathname = usePathname();
  const section = useActiveSection(pathname === "/");
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButton.current?.focus();
  }, []);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 240 && y > prev + 2);
    if (y < prev - 2) setHidden(false);
  });

  return (
    <>
      <m.header
        className="fixed inset-x-0 top-0 z-50"
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: hidden && !menuOpen ? "-110%" : 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
      >
        <div className="container-page pt-3">
          <m.div
            className="relative flex h-[68px] items-center justify-between gap-4 rounded-full px-3 pl-5 lg:px-4 lg:pl-6"
            animate={{ scale: scrolled ? 0.985 : 1, y: scrolled ? 4 : 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
          >
            {/* Glass background fades in on scroll (opacity only — cheap to animate) */}
            <m.div
              aria-hidden
              className="absolute inset-0 -z-10 rounded-full border border-hairline bg-ivory/75 shadow-[var(--shadow-warm)] backdrop-blur-xl"
              initial={false}
              animate={{ opacity: scrolled ? 1 : 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
            />

            <Link href="/" className="shrink-0">
              <Wordmark />
            </Link>

            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-1" onPointerLeave={() => setHovered(null)}>
                {nav.map((item) => {
                  const active = isActive(item.href, pathname, section);
                  return (
                    <li key={item.label} className="relative">
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onPointerEnter={() => setHovered(item.label)}
                        className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-medium transition-colors duration-300 ${
                          active ? "text-cocoa" : "text-cocoa-soft hover:text-cocoa"
                        }`}
                      >
                        <span className="relative flex size-1.5 items-center justify-center">
                          {active && (
                            <m.span
                              layoutId="nav-dot"
                              className="absolute size-1.5 rounded-full bg-bronze"
                              transition={{ type: "spring", stiffness: 380, damping: 32 }}
                            />
                          )}
                        </span>
                        <span className="relative">
                          {item.label}
                          <span
                            aria-hidden
                            className="absolute -bottom-0.5 left-0 h-px w-full origin-center scale-x-0 bg-bronze/60 transition-transform duration-500 ease-[var(--ease-out-quint)]"
                            style={{ transform: hovered === item.label && !active ? "scaleX(1)" : undefined }}
                          />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <div className="hidden md:block">
                <LanguageChip />
              </div>
              <div className="hidden xl:block">
                <Button
                  href={contact.whatsappMessageHref}
                  external
                  variant="outline"
                  size="sm"
                  icon={<MessageCircle className="size-4" strokeWidth={1.6} />}
                >
                  WhatsApp
                </Button>
              </div>
              <div className="hidden sm:block">
                <Button href="/register" size="sm">
                  Register
                </Button>
              </div>
              <button
                ref={menuButton}
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className="flex size-11 items-center justify-center rounded-full border border-hairline bg-ivory/70 text-cocoa transition-colors hover:bg-ivory lg:hidden"
              >
                <Menu className="size-5" strokeWidth={1.6} />
              </button>
            </div>
          </m.div>
        </div>
      </m.header>

      <AnimatePresence>
        {menuOpen && (
          <MobileMenu
            pathname={pathname}
            onClose={closeMenu}
          />
        )}
      </AnimatePresence>
    </>
  );
}
