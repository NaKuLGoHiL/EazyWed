import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";

/** Shown for unpublished, renamed or unknown article addresses. */
export default function PostNotFound() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col items-center justify-center pb-10 pt-40 text-center">
      <div aria-hidden className="relative size-28">
        <div className="absolute inset-0 rounded-full border border-taupe/40" />
        <div className="absolute inset-4 rounded-full border border-dashed border-taupe/40" />
        <span className="absolute inset-0 flex items-center justify-center font-serif text-4xl font-bold text-graphite">?</span>
      </div>
      <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-graphite">Article not found</p>
      <h1 className="mt-4 max-w-[16ch] font-serif text-[clamp(2.4rem,1.6rem+3vw,4rem)] leading-[1.05] text-ink">
        This story isn’t <em className="text-graphite">here</em> anymore
      </h1>
      <p className="mt-5 max-w-md text-ink-soft">It may have been moved or taken down. The rest of the blog is a click away.</p>
      <div className="mt-9">
        <Button href="/blog" icon={<ArrowLeft className="size-4" />}>
          Back to the blog
        </Button>
      </div>
    </section>
  );
}
