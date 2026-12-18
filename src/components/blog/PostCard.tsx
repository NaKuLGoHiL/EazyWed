import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowUpRight } from "lucide-react";
import type { PostCard as Post } from "@/lib/cms";
import { formatDate } from "@/lib/date";
import { CoverArt } from "./CoverArt";

/** Blog card. `large` is the featured layout (image beside text on desktop). */
export function PostCard({ post, large = false }: { post: Post; large?: boolean }) {
  return (
    <article
      className={`group relative flex h-full overflow-hidden rounded-[var(--radius-card)] border border-hairline bg-surface transition-shadow duration-500 hover:shadow-[var(--shadow-soft-lg)] ${
        large ? "flex-col lg:grid lg:grid-cols-[1.25fr_1fr]" : "flex-col"
      }`}
    >
      <ViewTransition name={`post-cover-${post.slug}`} share="morph" default="none">
        <div className={`relative overflow-hidden ${large ? "aspect-[16/10] lg:aspect-auto lg:min-h-[420px]" : "aspect-[16/10]"}`}>
          <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-out-quint)] group-hover:scale-[1.04]">
            {post.cover ? (
              <Image
                src={post.cover.url}
                alt={post.cover.alt}
                fill
                sizes={large ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                className="object-cover"
              />
            ) : (
              <CoverArt title={post.title} className="h-full w-full" />
            )}
          </div>
        </div>
      </ViewTransition>

      <div className={`flex flex-1 flex-col ${large ? "p-8 md:p-12" : "p-7"}`}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold uppercase tracking-[0.16em] text-graphite">
          {post.categories[0] && <span>{post.categories[0].title}</span>}
          {post.categories[0] && <span aria-hidden className="size-1 rounded-full bg-taupe" />}
          <span className="text-ink-soft">{post.readingMinutes} min read</span>
        </div>
        <h3 className={`mt-4 font-serif text-ink ${large ? "text-[clamp(2rem,1.4rem+2vw,3.25rem)] leading-[1.02]" : "text-[1.75rem] leading-[1.08]"}`}>
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {post.title}
          </Link>
        </h3>
        <p className={`mt-4 text-ink-soft ${large ? "text-[17px] leading-relaxed" : "line-clamp-3 text-[15px] leading-relaxed"}`}>{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-8 text-sm text-ink-soft">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span className="flex size-10 items-center justify-center rounded-full border border-hairline text-ink transition-all duration-500 group-hover:rotate-45 group-hover:border-graphite group-hover:bg-graphite group-hover:text-surface">
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </div>
      {/* Keyboard focus ring for the whole card */}
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] ring-graphite ring-offset-2 group-has-[a:focus-visible]:ring-2" />
    </article>
  );
}
