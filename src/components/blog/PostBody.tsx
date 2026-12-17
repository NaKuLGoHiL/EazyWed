import Image from "next/image";
import { RichText, LinkJSXConverter, type JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import type { SerializedEditorState, SerializedLexicalNode } from "@payloadcms/richtext-lexical/lexical";
import { slugify } from "@/lib/text";

type Node = SerializedLexicalNode & { text?: string; children?: Node[] };

function textOf(node: Node): string {
  return (node.text ?? "") + (node.children ?? []).map(textOf).join("");
}

type UploadValue = { url?: string; alt?: string; width?: number; height?: number; mimeType?: string; filename?: string };

const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...LinkJSXConverter({
    // Links to another post in the editor point at its blog page
    internalDocToHref: ({ linkNode }) => {
      const doc = linkNode.fields.doc?.value as { slug?: string } | undefined;
      return doc?.slug ? `/blog/${doc.slug}` : "/blog";
    },
  }),
  // The page title is the only <h1>; headings in the body start at <h2> and get anchors
  heading: ({ node, nodesToJSX }) => {
    const tag = node.tag === "h1" ? "h2" : node.tag;
    const Tag = (["h2", "h3", "h4", "h5", "h6"].includes(tag) ? tag : "h2") as "h2";
    const id = slugify(textOf(node as unknown as Node));
    return <Tag id={id || undefined}>{nodesToJSX({ nodes: node.children })}</Tag>;
  },
  upload: ({ node }) => {
    const value = (node as unknown as { value?: UploadValue | number }).value;
    if (!value || typeof value !== "object" || !value.url) return null;
    if (!value.mimeType?.startsWith("image")) {
      return (
        <a href={value.url} target="_blank" rel="noopener noreferrer">
          {value.filename}
        </a>
      );
    }
    return (
      <figure>
        <Image
          src={value.url}
          alt={value.alt ?? ""}
          width={value.width ?? 1600}
          height={value.height ?? 900}
          sizes="(min-width: 768px) 720px, 100vw"
        />
        {value.alt && <figcaption>{value.alt}</figcaption>}
      </figure>
    );
  },
});

/** Renders a post's rich text with the site's article styles (`.prose-ew`). */
export function PostBody({ content }: { content: SerializedEditorState }) {
  return <RichText data={content} converters={converters} className="prose-ew" disableIndent disableTextAlign />;
}
