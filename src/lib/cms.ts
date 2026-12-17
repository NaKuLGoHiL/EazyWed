import "server-only";
import config from "@payload-config";
import { cacheLife, cacheTag } from "next/cache";
import { getPayload } from "payload";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import type { Faq, Service, Stat, Testimonial } from "@/content/site";
import type { Category, Media, Post } from "@/payload-types";
import { TAGS, postTag } from "@/payload/hooks/revalidate";

/**
 * The website's read path for content managed in the admin (/admin).
 * Each getter is cached and tagged; saving in the admin revalidates the tag
 * (src/payload/hooks/revalidate.ts), so changes show without a rebuild.
 * Return shapes match src/content/site.ts so components stay unchanged.
 */

export type Contact = {
  phone: string;
  phoneHref: string;
  whatsappHref: string;
  whatsappMessageHref: string;
  email: string;
  address: string[];
  mapQuery: string;
  hours?: string;
};

export type SocialLink = { label: string; handle?: string; href: string };

export type SiteSettings = { contact: Contact; social: SocialLink[] };

export type HomepageContent = {
  hero: { eyebrow: string; headline: string[]; body: string };
  stats: Stat[];
  founderParagraphs: string[];
};

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

/** e.g. 14999 → "₹14,999" */
export function formatPrice(rupees: number) {
  return inr.format(rupees);
}

async function cms() {
  return getPayload({ config });
}

export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.services);
  const { docs } = await (await cms()).find({ collection: "services", sort: "order", limit: 50, depth: 0 });
  return docs.map((s) => ({
    slug: s.slug,
    title: s.title,
    shortTitle: s.shortTitle,
    tagline: s.tagline,
    price: formatPrice(s.price),
    priceUnit: s.priceUnit,
    priceNote: s.priceNote ?? undefined,
    description: s.description,
    features: s.features.map((f) => f.text),
    details: s.details?.length ? s.details.map((d) => d.text) : undefined,
    bestFor: s.bestFor,
    recommended: Boolean(s.recommended),
    cta: { label: s.ctaLabel, href: s.ctaHref },
  }));
}

export async function getFaqs(): Promise<(Faq & { showOnPricing: boolean })[]> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.faqs);
  const { docs } = await (await cms()).find({ collection: "faqs", sort: "order", limit: 100, depth: 0 });
  return docs.map((f) => ({ q: f.question, a: f.answer, showOnPricing: Boolean(f.showOnPricing) }));
}

export async function getTestimonials(): Promise<Testimonial[]> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.testimonials);
  // overrideAccess is false, so only published testimonials are returned.
  const { docs } = await (await cms()).find({
    collection: "testimonials",
    overrideAccess: false,
    sort: "-createdAt",
    limit: 12,
    depth: 0,
  });
  return docs.map((t) => ({ quote: t.quote, name: t.name, date: t.date ?? "", placeholder: false }));
}

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.siteSettings);
  const s = await (await cms()).findGlobal({ slug: "site-settings", depth: 0 });
  const wa = `https://wa.me/${s.phoneNumber}`;
  return {
    contact: {
      phone: s.phoneDisplay,
      phoneHref: `tel:+${s.phoneNumber}`,
      whatsappHref: wa,
      whatsappMessageHref: `${wa}?text=${encodeURIComponent(s.whatsappMessage)}`,
      email: s.email,
      address: s.addressLines.map((a) => a.line),
      mapQuery: s.mapQuery,
      hours: s.hours || undefined,
    },
    social: (s.social ?? []).map((l) => ({ label: l.label, handle: l.handle ?? undefined, href: l.url })),
  };
}

export async function getHomepage(): Promise<HomepageContent> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.homepage);
  const h = await (await cms()).findGlobal({ slug: "homepage", depth: 0 });
  return {
    hero: { eyebrow: h.heroEyebrow, headline: h.heroHeadline.map((l) => l.line), body: h.heroBody },
    stats: (h.stats ?? []).map((s) => ({
      icon: s.icon,
      label: s.label,
      value: s.value,
      countTo: s.countTo ?? undefined,
      suffix: s.suffix ?? undefined,
      href: s.href ?? undefined,
    })),
    founderParagraphs: h.founderParagraphs.map((p) => p.text),
  };
}

// ---------------------------------------------------------------- blog

export type BlogImage = { url: string; width: number; height: number; alt: string };
export type BlogCategory = { title: string; slug: string };

export type PostCard = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  author: string;
  categories: BlogCategory[];
  cover?: BlogImage;
  featured: boolean;
  readingMinutes: number;
};

export type FullPost = PostCard & {
  content: SerializedEditorState;
  seoTitle?: string;
  seoDescription?: string;
};

function toImage(media: number | Media | null | undefined, size?: "card" | "wide"): BlogImage | undefined {
  if (!media || typeof media === "number" || !media.url) return undefined;
  const sized = size ? media.sizes?.[size] : undefined;
  if (sized?.url && sized.width && sized.height) {
    return { url: sized.url, width: sized.width, height: sized.height, alt: media.alt };
  }
  return { url: media.url, width: media.width ?? 1600, height: media.height ?? 900, alt: media.alt };
}

/** Plain text of a rich-text document (for reading time). */
function plainText(node: unknown): string {
  if (!node || typeof node !== "object") return "";
  const n = node as { text?: string; children?: unknown[]; root?: unknown };
  if (n.root) return plainText(n.root);
  return (n.text ?? "") + " " + (n.children ?? []).map(plainText).join(" ");
}

function toCard(p: Post, size: "card" | "wide" = "card"): PostCard {
  const words = plainText(p.content).split(/\s+/).filter(Boolean).length;
  return {
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    publishedAt: p.publishedAt ?? p.createdAt,
    author: p.author || "EazyWed",
    categories: (p.categories ?? [])
      .filter((c): c is Category => typeof c === "object" && c !== null)
      .map((c) => ({ title: c.title, slug: c.slug })),
    cover: toImage(p.coverImage, size),
    featured: Boolean(p.featured),
    readingMinutes: Math.max(1, Math.round(words / 220)),
  };
}

/** Published posts, newest first. */
export async function getPosts(): Promise<PostCard[]> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.posts);
  // overrideAccess false: only published posts are returned.
  const { docs } = await (await cms()).find({
    collection: "posts",
    overrideAccess: false,
    sort: "-publishedAt",
    limit: 200,
    depth: 1,
  });
  return docs.map((p) => toCard(p));
}

export async function getPost(slug: string): Promise<FullPost | null> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.posts, postTag(slug));
  const { docs } = await (await cms()).find({
    collection: "posts",
    overrideAccess: false,
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 2,
  });
  const p = docs[0];
  if (!p) return null;
  return {
    ...toCard(p, "wide"),
    content: p.content as unknown as SerializedEditorState,
    seoTitle: p.seo?.title || undefined,
    seoDescription: p.seo?.description || undefined,
  };
}
