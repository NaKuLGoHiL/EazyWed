import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { contactPage } from "@/content/site";
import { getSiteSettings } from "@/lib/cms";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { FormSkeleton } from "@/components/forms/FormSkeleton";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact EazyWed Matrimonial Haven in Tardeo, Mumbai — call, WhatsApp, email or send us a message.",
};

export default async function ContactPage() {
  const { contact } = await getSiteSettings();
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`;
  const rows: { Icon: typeof Phone; label: string; value: string; href?: string; external?: boolean }[] = [
    { Icon: Phone, label: "Call", value: contact.phone, href: contact.phoneHref },
    { Icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: contact.whatsappMessageHref, external: true },
    { Icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    // Shown only once office hours are filled in the admin
    ...(contact.hours ? [{ Icon: Clock, label: "Hours", value: contact.hours }] : []),
  ];

  return (
    <>
      <PageHero eyebrow={contactPage.eyebrow} title={contactPage.title} body={contactPage.body} />

      <section className="container-page pb-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.25fr]">
          <Reveal className="flex flex-col gap-6">
            <div className="on-dark rounded-[var(--radius-frame)] bg-wine-deep p-8 text-surface sm:p-10">
              <h2 className="font-serif text-3xl">Talk to us</h2>
              <ul className="mt-8 divide-y divide-surface/10">
                {rows.map(({ Icon, label, value, href, external }) => (
                  <li key={label} className="py-4">
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group flex items-center gap-4"
                      >
                        <span className="flex size-11 items-center justify-center rounded-full bg-surface/10 text-taupe transition-colors duration-300 group-hover:bg-taupe group-hover:text-ink">
                          <Icon className="size-5" strokeWidth={1.5} />
                        </span>
                        <span>
                          <span className="block text-xs uppercase tracking-[0.2em] text-surface/50">{label}</span>
                          <span className="block text-[15px] transition-colors group-hover:text-taupe">{value}</span>
                        </span>
                      </a>
                    ) : (
                      <div className="flex items-center gap-4">
                        <span className="flex size-11 items-center justify-center rounded-full bg-surface/10 text-taupe">
                          <Icon className="size-5" strokeWidth={1.5} />
                        </span>
                        <span>
                          <span className="block text-xs uppercase tracking-[0.2em] text-surface/50">{label}</span>
                          <span className="block text-[15px]">{value}</span>
                        </span>
                      </div>
                    )}
                  </li>
                ))}
                <li className="flex gap-4 py-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface/10 text-taupe">
                    <MapPin className="size-5" strokeWidth={1.5} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-[0.2em] text-surface/50">Visit</span>
                    <address className="not-italic text-[15px] leading-relaxed">
                      {contact.address.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </address>
                  </span>
                </li>
              </ul>
            </div>
            <div className="relative min-h-[280px] flex-1 overflow-hidden rounded-[var(--radius-frame)] border border-hairline bg-mist">
              <iframe
                title="EazyWed office on Google Maps"
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full grayscale-[35%] sepia-[15%]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Suspense fallback={<FormSkeleton />}>
              <ContactForm />
            </Suspense>
          </Reveal>
        </div>
      </section>
    </>
  );
}
