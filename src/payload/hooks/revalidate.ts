import { revalidateTag } from "next/cache";
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from "payload";

/**
 * Cache tags shared by the website's data getters (src/lib/cms.ts) and the
 * admin hooks below. Saving in the admin invalidates the matching tag, so the
 * site shows the change on the next visit without a rebuild.
 */
export const TAGS = {
  services: "cms:services",
  faqs: "cms:faqs",
  testimonials: "cms:testimonials",
  siteSettings: "cms:site-settings",
  homepage: "cms:homepage",
  posts: "cms:posts",
  categories: "cms:categories",
} as const;

/** Tag for a single blog post page. */
export const postTag = (slug: string) => `cms:post:${slug}`;

export function revalidate(tag: string, context: Record<string, unknown>) {
  // Seeding runs outside a Next.js request, where revalidation is unavailable.
  if (context.disableRevalidate) return;
  try {
    revalidateTag(tag, { expire: 0 });
  } catch {
    // Not inside a Next.js request (e.g. a CLI script) — nothing to revalidate.
  }
}

export const revalidateCollection =
  (tag: string): CollectionAfterChangeHook =>
  ({ doc, req }) => {
    revalidate(tag, req.context);
    return doc;
  };

export const revalidateCollectionDelete =
  (tag: string): CollectionAfterDeleteHook =>
  ({ doc, req }) => {
    revalidate(tag, req.context);
    return doc;
  };

export const revalidateGlobal =
  (tag: string): GlobalAfterChangeHook =>
  ({ doc, req }) => {
    revalidate(tag, req.context);
    return doc;
  };
