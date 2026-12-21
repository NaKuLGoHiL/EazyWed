import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUpRight, Download, Mail, MapPin, Phone } from "lucide-react";
import { nav, site } from "@/content/site";
import { getServices, getSiteSettings } from "@/lib/cms";
import { Reveal } from "@/components/motion/Reveal";
import { Wordmark } from "@/components/ui/Wordmark";
import { Mandala } from "@/components/ui/Ornaments";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const legal = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

const linkClass =
  "group inline-flex min-h-10 items-center gap-1 text-white/80 transition-colors duration-200 hover:text-white lg:min-h-0";

export async function Footer() {
  const [year, services, { contact, social }] = await Promise.all([currentYear(), getServices(), getSiteSettings()]);

  return (
    <footer className="on-dark relative isolate mt-12 overflow-hidden bg-wine-deep text-white lg:mt-16">
      {/* Faint gold mandala in the corner */}
      <Mandala className="pointer-events-none absolute -right-32 -top-32 -z-10 w-[420px] text-gold opacity-[0.1]" />
      <div className="container-page pt-12 lg:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr] lg:gap-12">
          <Reveal className="col-span-2 lg:col-span-1">
            <Wordmark tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/75">
              Bespoke, founder-led matchmaking in Mumbai. Where timeless traditions meet intelligent matchmaking.
            </p>
            <p className="mt-5 font-serif text-lg italic text-gold-light">Made in Heaven</p>
          </Reveal>

          <Reveal delay={0.05}>
            <h2 className="font-sans text-sm font-semibold text-gold-light">Explore</h2>
            <ul className="mt-4 space-y-0.5 text-sm lg:mt-5 lg:space-y-3">
              {nav.map((n) => (
                <li key={n.label}>
                  <Link href={n.href} className={linkClass}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-sans text-sm font-semibold text-gold-light">Services</h2>
            <ul className="mt-4 space-y-0.5 text-sm lg:mt-5 lg:space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/pricing#${s.slug}`} className={linkClass}>
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <a href={site.brochure} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <Download className="size-3.5" /> Brochure (PDF)
                </a>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="col-span-2 lg:col-span-1">
            <h2 className="font-sans text-sm font-semibold text-gold-light">Visit & talk</h2>
            <ul className="mt-4 space-y-1 text-sm lg:mt-5 lg:space-y-4">
              <li>
                <a href={contact.phoneHref} className={linkClass}>
                  <Phone className="mr-1 size-4 text-gold-light" strokeWidth={1.5} /> {contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className={linkClass}>
                  <Mail className="mr-1 size-4 text-gold-light" strokeWidth={1.5} /> {contact.email}
                </a>
              </li>
              <li className="flex gap-2 text-white/80">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold-light" strokeWidth={1.5} />
                <address className="not-italic leading-relaxed">
                  {contact.address.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </li>
              <li className="flex gap-4 pt-1">
                {social.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {s.label}
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                ))}
              </li>
            </ul>
          </Reveal>
        </div>
      </div>

      <div className="mt-12 lg:mt-14" />

      <div className="border-t border-gold/40">
        <div className="container-page flex flex-col items-center justify-between gap-2 pb-[calc(env(safe-area-inset-bottom)+6.5rem)] pt-5 text-xs text-white/70 md:flex-row lg:gap-4 lg:py-6">
          <p>
            © {year} {site.fullName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap justify-center gap-x-5">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-11 items-center transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
