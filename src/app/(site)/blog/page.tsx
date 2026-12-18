import type { Metadata } from "next";
import { Feather } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { BlogIndex } from "@/components/blog/BlogIndex";
import { FinalCta } from "@/components/sections/FinalCta";
import { getPosts, type BlogCategory } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Blog",
  description: "Guidance on matchmaking, marriage and family from EazyWed Matrimonial Haven in Mumbai.",
  alternates: { types: { "application/rss+xml": "/blog/rss.xml" } },
};

export default async function BlogPage() {
  const posts = await getPosts();
  // Topics that have at least one published post
  const categories = [...new Map(posts.flatMap((p) => p.categories).map((c) => [c.slug, c])).values()] as BlogCategory[];

  return (
    <>
      <PageHero
        eyebrow="The EazyWed blog"
        title="Notes on finding *the one*"
        body="Thoughtful guidance on matchmaking, marriage and family — from the people who sit with families every day."
      />

      <section className="container-page pb-10">
        {posts.length > 0 ? (
          <BlogIndex posts={posts} categories={categories} />
        ) : (
          <Reveal>
            <div className="relative overflow-hidden rounded-[var(--radius-frame)] border border-hairline bg-surface px-6 py-20 text-center md:py-28">
              <div aria-hidden className="absolute left-1/2 top-1/2 -z-0 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-taupe/20" />
              <div aria-hidden className="absolute left-1/2 top-1/2 size-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-taupe/25" />
              <div className="relative">
                <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-paper text-graphite">
                  <Feather className="size-6" strokeWidth={1.4} />
                </span>
                <h2 className="mt-6 font-serif text-[clamp(2rem,1.5rem+2vw,3rem)] leading-tight text-ink">
                  The first stories are on their way
                </h2>
                <p className="mx-auto mt-4 max-w-md text-ink-soft">
                  Until then, our founder is happy to answer your questions personally.
                </p>
                <div className="mt-8 flex justify-center">
                  <Button href="/contact" variant="outline">
                    Ask a question
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </section>

      <FinalCta />
    </>
  );
}
