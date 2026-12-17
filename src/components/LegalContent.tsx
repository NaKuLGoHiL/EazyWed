import type { LegalPage } from "@/content/legal";
import { PageHeading } from "@/components/ui";

export function LegalContent({ page }: { page: LegalPage }) {
  return (
    <>
      <PageHeading title={page.title} />
      <section className="bg-sand px-5 py-16">
        <article className="mx-auto max-w-3xl space-y-4 rounded-2xl bg-white p-7 text-sm leading-relaxed shadow-sm md:p-12">
          {page.blocks.map((block, i) => {
            switch (block.type) {
              case "h":
                return (
                  <h2 key={i} className="pt-4 text-2xl font-semibold">
                    {block.text}
                  </h2>
                );
              case "sub":
                return (
                  <h3 key={i} className="font-sans font-semibold">
                    {block.text}
                  </h3>
                );
              case "p":
                return <p key={i}>{block.text}</p>;
              case "ul":
                return (
                  <ul key={i} className="list-disc space-y-1 pl-6">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
            }
          })}
        </article>
      </section>
    </>
  );
}
