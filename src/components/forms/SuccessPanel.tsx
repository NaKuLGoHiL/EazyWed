"use client";

import { m } from "motion/react";
import { useLenis } from "lenis/react";
import { useEffect, useRef } from "react";
import { Check, MessageCircle } from "lucide-react";
import { EASE_OUT } from "@/lib/motion";
import { buttonClasses } from "@/components/ui/Button";
import { PetalBurst } from "./PetalBurst";
import { useContact } from "@/components/layout/ContactProvider";

export function SuccessPanel({ title, body }: { title: string; body: string }) {
  const contact = useContact();
  const ref = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  // Bring the confirmation into view (the form may have been scrolled past).
  useEffect(() => {
    if (!ref.current) return;
    if (lenis) lenis.scrollTo(ref.current, { offset: -140 });
    else ref.current.scrollIntoView({ block: "center" });
  }, [lenis]);

  return (
    <m.div
      ref={ref}
      role="status"
      className="relative overflow-hidden rounded-[var(--radius-frame)] border border-hairline bg-surface px-8 py-16 text-center shadow-[var(--shadow-soft)]"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: EASE_OUT }}
    >
      <PetalBurst />
      <m.span
        className="mx-auto flex size-16 items-center justify-center rounded-full bg-graphite text-surface"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.1 }}
      >
        <Check className="size-7" strokeWidth={2.2} />
      </m.span>
      <h2 className="mt-6 font-serif text-4xl text-ink">{title}</h2>
      <p className="mx-auto mt-3 max-w-md text-ink-soft">{body}</p>
      <a
        href={contact.whatsappMessageHref}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClasses("outline", "md", "mt-8")}
      >
        <MessageCircle className="size-4" strokeWidth={1.6} /> Say hello on WhatsApp
      </a>
    </m.div>
  );
}
