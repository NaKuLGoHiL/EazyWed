import type { CollectionConfig } from "payload";
import { anyone, isStaff } from "../access";
import { TAGS, revalidateCollection, revalidateCollectionDelete } from "../hooks/revalidate";

export const Services: CollectionConfig = {
  slug: "services",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "price", "priceUnit", "recommended", "order"],
    group: "Content",
    description: "Services and prices shown on the home, pricing and register pages.",
  },
  defaultSort: "order",
  access: { read: anyone, create: isStaff, update: isStaff, delete: isStaff },
  hooks: {
    afterChange: [revalidateCollection(TAGS.services)],
    afterDelete: [revalidateCollectionDelete(TAGS.services)],
  },
  fields: [
    {
      type: "row",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "shortTitle", type: "text", required: true, admin: { description: "Used in menus and the footer." } },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "slug",
          type: "text",
          required: true,
          unique: true,
          index: true,
          admin: { description: "Used in links, e.g. /pricing#signature-match-program. Avoid changing it." },
        },
        { name: "order", type: "number", defaultValue: 0, admin: { description: "Lower numbers show first." } },
      ],
    },
    { name: "tagline", type: "text", required: true },
    {
      type: "row",
      fields: [
        {
          name: "price",
          type: "number",
          required: true,
          min: 0,
          admin: { description: "In rupees, e.g. 14999.", components: { Cell: "/payload/components/PriceCell" } },
        },
        { name: "priceUnit", type: "text", required: true, admin: { description: "e.g. “one-time registration”." } },
      ],
    },
    { name: "priceNote", type: "text", admin: { description: "Optional small print under the price." } },
    { name: "description", type: "textarea", required: true },
    {
      name: "features",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "The first four also appear on the home page." },
      fields: [{ name: "text", type: "text", required: true }],
    },
    { name: "details", type: "array", fields: [{ name: "text", type: "text", required: true }] },
    { name: "bestFor", type: "textarea", required: true },
    { name: "recommended", type: "checkbox", defaultValue: false, admin: { description: "Highlights this card." } },
    {
      type: "row",
      fields: [
        { name: "ctaLabel", label: "Button label", type: "text", required: true },
        { name: "ctaHref", label: "Button link", type: "text", required: true },
      ],
    },
  ],
};
