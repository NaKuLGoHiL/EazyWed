import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { finalCta } from "@/content/site";
import { getSiteSettings } from "@/lib/cms";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Button } from "@/components/ui/Button";
import { WeddingRings } from "@/components/fx/WeddingRings";

export async function FinalCta() {
  const { contact } = await getSiteSettings();
  return (
    <section id="contact" className="container-page scroll-mt-28 pt-10">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[var(--radius-frame)] on-dark bg-[radial-gradient(120%_90%_at_50%_0%,#9d174d_0%,#831843_50%,#3b1835_100%)] px-6 py-14 text-center text-paper sm:px-12 sm:py-20 md:py-28">
          {/* Slowly turning rings */}
          <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 size-[900px] -translate-x-1/2 -translate-y-1/2">
            <div className="size-full animate-[spin_80s_linear_infinite] rounded-full border border-surface/10" />
            <div className="absolute inset-[120px] animate-[spin_60s_linear_infinite_reverse] rounded-full border border-dashed border-taupe/25" />
            <div className="absolute inset-[240px] rounded-full border border-surface/10" />
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-[url('/images/grain.png')] opacity-[0.07] mix-blend-overlay" />
          <WeddingRings className="mx-auto mb-6 w-24 text-gold sm:w-28" />
          <SplitText as="h2" text={finalCta.title} className="text-[clamp(2.8rem,1.8rem+4vw,5.5rem)] leading-none" />
          <Reveal delay={0.15}>
            <p className="mx-auto mt-6 max-w-md text-[17px] text-paper/75">{finalCta.body}</p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Button href="/register" variant="light" size="lg" icon={<ArrowRight className="size-4" />}>
                Register now
              </Button>
              <Button
                href={contact.whatsappMessageHref}
                external
                variant="outline-light"
                size="lg"
                icon={<MessageCircle className="size-4" strokeWidth={1.6} />}
              >
                WhatsApp us
              </Button>
            </div>
            <p className="mt-8 text-sm text-paper/70">
              Have a question first?{" "}
              <Link href="/faq" className="font-semibold text-paper underline underline-offset-4 hover:text-gold">
                Read the FAQ
              </Link>
            </p>
          </Reveal>
        </div>
      </Reveal>
    </section>
  );
}
