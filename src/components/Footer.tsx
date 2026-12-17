import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

const quickLinks = [
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Terms & Condition", href: "/terms-and-conditions" },
];

export function Footer() {
  return (
    <footer className="bg-forest text-sand">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src={site.logo} alt={site.fullName} width={140} height={140} />
        </div>

        <div>
          <h2 className="mb-4 text-2xl">Quick Links</h2>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="hover:text-rose">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-2xl">Follow</h2>
          <ul className="space-y-2 text-sm">
            {site.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-rose">
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.contact.email}`} className="hover:text-rose">
                Email
              </a>
            </li>
            <li>
              <a href={site.brochure} target="_blank" rel="noopener noreferrer" className="hover:text-rose">
                Brochure
              </a>
            </li>
            <li>
              <a href={site.contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-rose">
                Whatsapp
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-2xl">Contact</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={site.contact.phoneHref} className="hover:text-rose">
                {site.contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.contact.email}`} className="hover:text-rose">
                {site.contact.email}
              </a>
            </li>
            <li>
              <address className="not-italic leading-relaxed">
                {site.contact.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-sand/80">{site.copyright}</div>
    </footer>
  );
}
