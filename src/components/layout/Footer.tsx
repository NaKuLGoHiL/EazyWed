import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUpRight, Download, Mail, MapPin, Phone } from "lucide-react";
import { nav, site } from "@/content/site";
import { getServices, getSiteSettings } from "@/lib/cms";
import { Reveal } from "@/components/motion/Reveal";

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
  "group inline-flex min-h-10 items-center gap-1 text-surface/70 transition-colors duration-300 hover:text-surface lg:min-h-0";

export async function Footer() {
  const [year, services, { contact, social }] = await Promise.all([currentYear(), getServices(), getSiteSettings()]);

  return (
    <footer className="on-dark relative mt-12 lg:mt-24 overflow-hidden rounded-t-[var(--radius-frame)] bg-wine-deep text-surface">
      <div className="container-page pt-14 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr] lg:gap-12">
          <Reveal className="col-span-2 lg:col-span-1">
            <Image src={site.logoLight} alt={site.fullName} width={132} height={132} className="-ml-3 -mt-6" />
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-surface/60">
              Bespoke, founder-led matchmaking in Mumbai. Where timeless traditions meet intelligent matchmaking.
            </p>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-taupe">Made in Heaven</p>
          </Reveal>

          <Reveal delay={0.05}>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-taupe">Explore</h2>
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
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-taupe">Services</h2>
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
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-taupe">Visit & talk</h2>
            <ul className="mt-4 space-y-1 text-sm lg:mt-5 lg:space-y-4">
              <li>
                <a href={contact.phoneHref} className={linkClass}>
                  <Phone className="mr-1 size-4 text-taupe" strokeWidth={1.5} /> {contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className={linkClass}>
                  <Mail className="mr-1 size-4 text-taupe" strokeWidth={1.5} /> {contact.email}
                </a>
              </li>
              <li className="flex gap-2 text-surface/70">
                <MapPin className="mt-0.5 size-4 shrink-0 text-taupe" strokeWidth={1.5} />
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

      {/* Oversized wordmark */}
      <div aria-hidden className="container-page mt-10 select-none overflow-hidden lg:mt-16">
        <Reveal y={60}>
          <p className="text-center font-serif text-[clamp(5rem,20vw,19rem)] font-semibold leading-[0.8] tracking-[-0.05em] text-surface/[0.05]">
            Eazy<em className="font-medium">Wed</em>
          </p>
        </Reveal>
      </div>

      <div className="border-t border-surface/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 pb-[calc(env(safe-area-inset-bottom)+6.5rem)] pt-5 text-xs text-surface/50 md:flex-row lg:gap-4 lg:py-6">
          <p>
            © {year} {site.fullName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap justify-center gap-x-5">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-11 items-center transition-colors hover:text-surface">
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
