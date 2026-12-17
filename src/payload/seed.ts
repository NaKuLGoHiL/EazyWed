import type { Payload } from "payload";
import { faqs, founder, hero, services, site, stats } from "@/content/site";

const ctx = { disableRevalidate: true };

/**
 * Fills an empty database with the website's current content
 * (src/content/site.ts). Runs on start-up and only touches empty parts, so
 * edits made in the admin are never overwritten.
 */
export async function seed(payload: Payload) {
  const { totalDocs: serviceCount } = await payload.count({ collection: "services", overrideAccess: true });
  if (serviceCount === 0) {
    for (const [i, s] of services.entries()) {
      await payload.create({
        collection: "services",
        overrideAccess: true,
        context: ctx,
        data: {
          title: s.title,
          shortTitle: s.shortTitle,
          slug: s.slug,
          order: i,
          tagline: s.tagline,
          price: Number(s.price.replace(/[^\d]/g, "")),
          priceUnit: s.priceUnit,
          priceNote: s.priceNote,
          description: s.description,
          features: s.features.map((text) => ({ text })),
          details: (s.details ?? []).map((text) => ({ text })),
          bestFor: s.bestFor,
          recommended: Boolean(s.recommended),
          ctaLabel: s.cta.label,
          ctaHref: s.cta.href,
        },
      });
    }
    payload.logger.info(`Seeded ${services.length} services`);
  }

  const { totalDocs: faqCount } = await payload.count({ collection: "faqs", overrideAccess: true });
  if (faqCount === 0) {
    for (const [i, f] of faqs.entries()) {
      await payload.create({
        collection: "faqs",
        overrideAccess: true,
        context: ctx,
        data: { question: f.q, answer: f.a, order: i, showOnPricing: /fee|refund|office/i.test(f.q) },
      });
    }
    payload.logger.info(`Seeded ${faqs.length} FAQs`);
  }

  const settings = await payload.findGlobal({ slug: "site-settings", overrideAccess: true });
  if (!settings.phoneNumber) {
    await payload.updateGlobal({
      slug: "site-settings",
      overrideAccess: true,
      context: ctx,
      data: {
        phoneDisplay: site.contact.phone,
        phoneNumber: site.contact.phoneHref.replace(/[^\d]/g, ""),
        email: site.contact.email,
        addressLines: site.contact.address.map((line) => ({ line })),
        mapQuery: site.contact.mapQuery,
        whatsappMessage: "Hi EazyWed, I'd like to know more about your matchmaking services.",
        social: site.social.map((s) => ({ label: s.label, handle: s.handle, url: s.href })),
      },
    });
    payload.logger.info("Seeded site settings");
  }

  const home = await payload.findGlobal({ slug: "homepage", overrideAccess: true });
  if (!home.heroEyebrow) {
    await payload.updateGlobal({
      slug: "homepage",
      overrideAccess: true,
      context: ctx,
      data: {
        heroEyebrow: hero.eyebrow,
        heroHeadline: hero.headline.map((line) => ({ line })),
        heroBody: hero.body,
        stats: stats.map((s) => ({
          icon: s.icon,
          label: s.label,
          value: s.value,
          countTo: s.countTo,
          suffix: s.suffix,
          href: s.href,
        })),
        founderParagraphs: founder.paragraphs.map((text) => ({ text })),
      },
    });
    payload.logger.info("Seeded home page");
  }
}
