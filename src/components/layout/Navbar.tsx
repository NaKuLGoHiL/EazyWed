"use client";

import { AnimatePresence, m, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, MessageCircle } from "lucide-react";
import { nav } from "@/content/site";

import { Button } from "@/components/ui/Button";
import { Wordmark } from "@/components/ui/Wordmark";
import { MobileMenu } from "./MobileMenu";
import { useContact } from "@/components/layout/ContactProvider";

const HOME_SECTIONS = ["about", "services"] as const;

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
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButton.current?.focus();
  }, []);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));

  return (
    <>
      {/* Sticky ivory bar; a hairline and soft shadow appear once the page scrolls */}
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b bg-paper/95 backdrop-blur-sm transition-[border-color,box-shadow] duration-300 ${
          scrolled ? "border-hairline shadow-[0_6px_24px_-12px_rgb(0_77_80/0.18)]" : "border-transparent"
        }`}
      >
        <div className="container-page flex h-[76px] items-center justify-between gap-4">
          <Link href="/" className="shrink-0" aria-label="EazyWed home">
            <Wordmark />
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => {
                const active = isActive(item.href, pathname, section);
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative flex min-h-11 items-center px-3.5 text-[15px] font-medium transition-colors duration-200 ${
                        active ? "text-graphite" : "text-ink-soft hover:text-graphite"
                      }`}
                    >
                      {item.label}
                      {active && (
                        <m.span
                          layoutId="nav-underline"
                          aria-hidden
                          className="absolute inset-x-3.5 bottom-1.5 h-px bg-gold"
                          transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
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
              className="flex size-11 items-center justify-center rounded-[var(--radius-control)] border border-hairline bg-surface text-ink transition-colors hover:bg-mist xl:hidden"
            >
              <Menu className="size-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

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
