import type { LegalPage } from "@/content/legal";
import { slugify } from "@/lib/text";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { Toc } from "./Toc";

export function LegalContent({ page }: { page: LegalPage }) {
  const headings = page.blocks
    .filter((b): b is { type: "h"; text: string } => b.type === "h")
    .filter((b) => b.text !== page.title)
    .map((b) => ({ id: slugify(b.text), text: b.text }));

  return (
    <>
      <PageHero eyebrow="Legal" title={page.title} body={page.description} />
      <section className="container-page pb-10">
        <div className="grid gap-12 lg:grid-cols-[260px_1fr] lg:gap-20">
          <aside className="hidden lg:block">
            <div className="sticky top-32">
              <Toc headings={headings} />
            </div>
          </aside>
          <Reveal>
            <article className="max-w-[68ch] space-y-5 text-[17px] leading-[1.75] text-cocoa-soft">
              {page.blocks.map((block, i) => {
                switch (block.type) {
                  case "h":
                    if (block.text === page.title) return null;
                    return (
                      <h2
                        key={i}
                        id={slugify(block.text)}
                        className="scroll-mt-32 pt-8 font-serif text-[32px] leading-tight text-cocoa first:pt-0"
                      >
                        {block.text}
                      </h2>
                    );
                  case "sub":
                    return (
                      <h3 key={i} className="pt-2 font-sans text-[15px] font-semibold text-cocoa">
                        {block.text}
                      </h3>
                    );
                  case "p":
                    return <p key={i}>{block.text}</p>;
                  case "ul":
                    return (
                      <ul key={i} className="space-y-2 pl-1">
                        {block.items.map((item) => (
                          <li key={item} className="flex gap-3">
                            <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-gold" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    );
                }
              })}
            </article>
          </Reveal>
        </div>
      </section>
    </>
  );
}
