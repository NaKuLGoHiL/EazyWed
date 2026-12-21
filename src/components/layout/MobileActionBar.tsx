"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { useContact } from "@/components/layout/ContactProvider";
import { WhatsAppIcon } from "@/components/layout/WhatsAppFab";

/**
 * Phones and tablets: a thumb-reach action bar (call, WhatsApp, register)
 * that slides up once the hero has scrolled away. Replaces the floating
 * WhatsApp button below the lg breakpoint.
 */
export function MobileActionBar() {
  const contact = useContact();
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 480));
  // Out of the way while someone is typing (the on-screen keyboard is up)
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    const isField = (t: EventTarget | null) =>
      t instanceof HTMLElement && t.matches("input:not([type=checkbox]):not([type=radio]), textarea, select");
    const onIn = (e: FocusEvent) => isField(e.target) && setTyping(true);
    const onOut = () => setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);
  // Pages that are themselves a form don't need it
  const formPage = pathname.startsWith("/register") || pathname.startsWith("/contact");

  return (
    <AnimatePresence>
      {show && !typing && !formPage && (
        <m.nav
          aria-label="Quick actions"
          className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto flex max-w-md items-center gap-2 rounded-full border border-hairline bg-surface/90 p-1.5 shadow-[0_18px_40px_-14px_rgb(59_24_53/0.35)] backdrop-blur-xl lg:hidden"
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        >
          <a
            href={contact.phoneHref}
            aria-label={`Call EazyWed on ${contact.phone}`}
            className="flex size-12 shrink-0 items-center justify-center rounded-full bg-mist text-wine active:scale-95"
          >
            <Phone className="size-5" strokeWidth={1.8} />
          </a>
          <a
            href={contact.whatsappMessageHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with EazyWed on WhatsApp"
            className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-white active:scale-95"
          >
            <WhatsAppIcon className="size-6" />
          </a>
          <Link
            href="/register"
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-wine text-[15px] font-semibold text-surface active:scale-[0.98]"
          >
            Register now
            <ArrowRight className="size-4" />
          </Link>
        </m.nav>
      )}
    </AnimatePresence>
  );
}
