import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ArrowLeft } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { CoverArt } from "@/components/blog/CoverArt";
import { PostBody } from "@/components/blog/PostBody";
import { PostCard } from "@/components/blog/PostCard";
import { ShareBar } from "@/components/blog/ShareBar";
import { FinalCta } from "@/components/sections/FinalCta";
import { site } from "@/content/site";
import { getPost, getPosts } from "@/lib/cms";
import { formatDate } from "@/lib/date";

/**
 * Cache Components needs at least one sample param at build time. With no
 * published posts yet, a placeholder is used and answered with a 404.
 * Posts published later render on first visit, then stay cached.
 */
const PLACEHOLDER = "__placeholder__";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = slug === PLACEHOLDER ? null : await getPost(slug);
  if (!post) return { title: "Article not found" };
  const title = post.seoTitle ?? post.title;
  const description = post.seoDescription ?? post.excerpt;
  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      publishedTime: post.publishedAt,
      authors: [post.author],
      ...(post.cover ? { images: [{ url: post.cover.url, width: post.cover.width, height: post.cover.height, alt: post.cover.alt }] } : {}),
    },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = slug === PLACEHOLDER ? null : await getPost(slug);
  if (!post) notFound();

  const all = await getPosts();
  const others = all.filter((p) => p.slug !== post.slug);
  const sameTopic = others.filter((p) => p.categories.some((c) => post.categories.some((pc) => pc.slug === c.slug)));
  const related = [...sameTopic, ...others.filter((p) => !sameTopic.includes(p))].slice(0, 3);
  const url = `${site.url}/blog/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: site.fullName, url: site.url },
    mainEntityOfPage: url,
    ...(post.cover ? { image: new URL(post.cover.url, site.url).toString() } : {}),
  };

  return (
    <>
      <article>
        <header className="container-page pt-36 md:pt-44">
          <div className="mx-auto max-w-[760px]">
            <Reveal y={10}>
              <Link
                href="/blog"
                className="group inline-flex items-center gap-2 text-sm font-medium text-ink-soft transition-colors hover:text-graphite"
              >
                <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
                All articles
              </Link>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="mt-8 flex flex-wrap items-center gap-2">
                {post.categories.map((c) => (
                  <span key={c.slug} className="rounded-full bg-mist/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-graphite">
                    {c.title}
                  </span>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-6 font-serif text-[clamp(2.3rem,1.5rem+3.2vw,4.25rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-ink">
                {post.title}
              </h1>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-6 max-w-2xl text-[19px] leading-relaxed text-ink-soft">{post.excerpt}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-soft">
                <span className="flex size-10 items-center justify-center rounded-full bg-ink font-serif text-lg font-semibold text-taupe">
                  {post.author.charAt(0)}
                </span>
                <span className="font-semibold text-ink">{post.author}</span>
                <span aria-hidden className="size-1 rounded-full bg-taupe" />
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                <span aria-hidden className="size-1 rounded-full bg-taupe" />
                <span>{post.readingMinutes} min read</span>
              </div>
            </Reveal>
          </div>
        </header>

        <div className="container-page mt-12 md:mt-16">
          <ViewTransition name={`post-cover-${post.slug}`} share="morph" default="none">
            <div className="relative mx-auto aspect-[16/9] max-w-[1120px] overflow-hidden rounded-[var(--radius-frame)] bg-mist">
              {post.cover ? (
                <Image src={post.cover.url} alt={post.cover.alt} fill priority sizes="(min-width: 1180px) 1120px, 100vw" className="object-cover" />
              ) : (
                <CoverArt title={post.title} className="h-full w-full" />
              )}
            </div>
          </ViewTransition>
        </div>

        <div className="container-page mt-14 md:mt-20">
          <div className="mx-auto max-w-[760px]">
            <PostBody content={post.content} />
            <div className="mt-16 border-t border-hairline pt-8">
              <ShareBar title={post.title} url={url} />
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="container-page mt-28">
          <Reveal>
            <h2 className="font-serif text-[clamp(2rem,1.5rem+2vw,3rem)] text-ink">Keep reading</h2>
          </Reveal>
          <RevealGroup as="ul" className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
            {related.map((p) => (
              <RevealItem as="li" key={p.slug}>
                <PostCard post={p} />
              </RevealItem>
            ))}
          </RevealGroup>
        </section>
      )}

      <div className="mt-28">
        <FinalCta />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
