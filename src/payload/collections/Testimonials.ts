import type { CollectionConfig } from "payload";
import { isStaff } from "../access";
import { TAGS, revalidateCollection, revalidateCollectionDelete } from "../hooks/revalidate";

export const Testimonials: CollectionConfig = {
  slug: "testimonials",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "date", "published"],
    group: "Content",
    description: "Only publish real testimonials, with the couple’s consent.",
  },
  access: {
    // The public site only ever sees published testimonials.
    read: ({ req }) => (req.user ? true : { published: { equals: true } }),
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  hooks: {
    afterChange: [revalidateCollection(TAGS.testimonials)],
    afterDelete: [revalidateCollectionDelete(TAGS.testimonials)],
  },
  fields: [
    { name: "quote", type: "textarea", required: true },
    {
      type: "row",
      fields: [
        { name: "name", type: "text", required: true, admin: { description: "e.g. “Riya & Karan”" } },
        { name: "date", type: "text", admin: { description: "e.g. “March 2026”" } },
      ],
    },
    { name: "published", type: "checkbox", defaultValue: false },
  ],
};
