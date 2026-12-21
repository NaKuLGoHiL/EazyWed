"use client";

import { AnimatePresence, m, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { EASE_OUT } from "@/lib/motion";
import { useContact } from "@/components/layout/ContactProvider";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.04 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.43 9.43 0 1 1 7.99 4.42Zm8.03-17.46A11.32 11.32 0 0 0 12.04.72C5.78.72.68 5.82.68 12.08c0 2 .52 3.96 1.52 5.68L.58 23.65l6.04-1.58a11.33 11.33 0 0 0 5.42 1.38h.01c6.26 0 11.36-5.1 11.36-11.36 0-3.04-1.18-5.89-3.34-8.04Z" />
    </svg>
  );
}

/** Floating WhatsApp button; appears once the hero has scrolled away. */
export function WhatsAppFab() {
  const contact = useContact();
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 600));

  return (
    <AnimatePresence>
      {show && (
        <m.a
          href={contact.whatsappMessageHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with EazyWed on WhatsApp"
          className="group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 hidden size-14 lg:flex items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_-8px_rgb(37_211_102/0.6)]"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
        >
          <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25d366]" />
          <WhatsAppIcon className="relative size-7" />
          <m.span
            className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs font-medium text-surface opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block"
            transition={{ ease: EASE_OUT }}
          >
            Chat with us
          </m.span>
        </m.a>
      )}
    </AnimatePresence>
  );
}
