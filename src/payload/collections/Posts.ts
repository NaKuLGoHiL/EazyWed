import type { CollectionConfig } from "payload";
import { isStaff } from "../access";
import { slugField } from "../fields/slug";
import { TAGS, postTag, revalidate } from "../hooks/revalidate";

/** Blog articles shown at /blog. Only published posts are public. */
export const Posts: CollectionConfig = {
  slug: "posts",
  labels: { singular: "Post", plural: "Posts" },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "status", "publishedAt", "categories"],
    group: "Blog",
    description: "Articles for the blog. Nothing is public until the status is Published.",
    preview: (doc) => (doc?.slug && doc?.status === "published" ? `/blog/${doc.slug}` : null),
  },
  defaultSort: "-publishedAt",
  access: {
    read: ({ req }) => (req.user ? true : { status: { equals: "published" } }),
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  hooks: {
    beforeChange: [
      // Stamp the publish date the first time a post goes live.
      ({ data, originalDoc }) => {
        const status = data.status ?? originalDoc?.status;
        if (status === "published" && !data.publishedAt && !originalDoc?.publishedAt) {
          return { ...data, publishedAt: new Date().toISOString() };
        }
        return data;
      },
    ],
    afterChange: [
      ({ doc, previousDoc, req }) => {
        revalidate(TAGS.posts, req.context);
        revalidate(postTag(doc.slug), req.context);
        // A renamed slug must stop serving the old cached page.
        if (previousDoc?.slug && previousDoc.slug !== doc.slug) revalidate(postTag(previousDoc.slug), req.context);
        return doc;
      },
    ],
    afterDelete: [
      ({ doc, req }) => {
        revalidate(TAGS.posts, req.context);
        revalidate(postTag(doc.slug), req.context);
        return doc;
      },
    ],
  },
  fields: [
    { name: "title", type: "text", required: true },
    {
      name: "excerpt",
      type: "textarea",
      required: true,
      maxLength: 280,
      admin: { description: "One or two sentences shown on the blog page and in search results." },
    },
    {
      name: "coverImage",
      type: "upload",
      relationTo: "media",
      admin: { description: "Wide photo, at least 1600px across. Optional." },
    },
    { name: "content", type: "richText", required: true },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "draft",
      options: [
        { label: "Draft", value: "draft" },
        { label: "Published", value: "published" },
      ],
      admin: { position: "sidebar", components: { Cell: "/payload/components/StatusCell" } },
    },
    slugField("title", "The web address: /blog/your-slug. Filled in from the title if left empty."),
    {
      name: "publishedAt",
      type: "date",
      admin: {
        position: "sidebar",
        date: { pickerAppearance: "dayAndTime" },
        description: "Set automatically when first published.",
      },
    },
    { name: "categories", type: "relationship", relationTo: "categories", hasMany: true, admin: { position: "sidebar" } },
    {
      name: "author",
      type: "text",
      defaultValue: "Hemali Manish Shah",
      admin: { position: "sidebar" },
    },
    { name: "featured", type: "checkbox", defaultValue: false, admin: { position: "sidebar", description: "Show large at the top of the blog." } },
    {
      name: "seo",
      label: "Search & sharing",
      type: "group",
      admin: { description: "Optional. Defaults to the title and excerpt." },
      fields: [
        { name: "title", type: "text", maxLength: 70 },
        { name: "description", type: "textarea", maxLength: 160 },
      ],
    },
  ],
};
