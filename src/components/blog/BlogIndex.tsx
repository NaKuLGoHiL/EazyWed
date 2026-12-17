"use client";

import { AnimatePresence, m } from "motion/react";
import { useMemo, useState } from "react";
import type { BlogCategory, PostCard as Post } from "@/lib/cms";
import { EASE_OUT, SPRING_SOFT } from "@/lib/motion";
import { PostCard } from "./PostCard";

/**
 * Featured post + grid, with category chips that filter in place.
 * Cards reflow with layout animations.
 */
export function BlogIndex({ posts, categories }: { posts: Post[]; categories: BlogCategory[] }) {
  const [active, setActive] = useState<string | null>(null);

  const visible = useMemo(
    () => (active ? posts.filter((p) => p.categories.some((c) => c.slug === active)) : posts),
    [posts, active],
  );
  const featured = active ? undefined : (posts.find((p) => p.featured) ?? posts[0]);
  const rest = featured ? visible.filter((p) => p.slug !== featured.slug) : visible;

  return (
    <div>
      {categories.length > 0 && (
        <div role="group" aria-label="Filter by topic" className="mb-10 flex flex-wrap gap-2">
          {[{ title: "All", slug: null as string | null }, ...categories].map((c) => {
            const selected = active === c.slug;
            return (
              <button
                key={c.slug ?? "all"}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(c.slug)}
                className={`relative h-10 rounded-full px-5 text-sm font-medium transition-colors duration-300 ${
                  selected ? "text-ivory" : "text-cocoa-soft hover:text-cocoa"
                }`}
              >
                {selected && (
                  <m.span layoutId="blog-chip" transition={SPRING_SOFT} className="absolute inset-0 -z-10 rounded-full bg-cocoa" />
                )}
                {!selected && <span aria-hidden className="absolute inset-0 -z-20 rounded-full border border-hairline bg-ivory/60" />}
                {c.title}
              </button>
            );
          })}
        </div>
      )}

      <AnimatePresence mode="popLayout" initial={false}>
        {featured && (
          <m.div
            key={`featured-${featured.slug}`}
            layout
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="mb-6"
          >
            <PostCard post={featured} large />
          </m.div>
        )}
      </AnimatePresence>

      <m.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {rest.map((post, i) => (
            <m.li
              key={post.slug}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT, delay: Math.min(i, 6) * 0.05 } }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
            >
              <PostCard post={post} />
            </m.li>
          ))}
        </AnimatePresence>
      </m.ul>

      {visible.length === 0 && (
        <p className="rounded-[var(--radius-card)] border border-dashed border-cocoa/15 p-10 text-center text-cocoa-soft">
          No articles in this topic yet.
        </p>
      )}
    </div>
  );
}
