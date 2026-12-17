import type { CollectionConfig } from "payload";
import { anyone, isStaff } from "../access";
import { TAGS, revalidateCollection, revalidateCollectionDelete } from "../hooks/revalidate";

export const Faqs: CollectionConfig = {
  slug: "faqs",
  labels: { singular: "FAQ", plural: "FAQs" },
  admin: { useAsTitle: "question", defaultColumns: ["question", "showOnPricing", "order"], group: "Content" },
  defaultSort: "order",
  access: { read: anyone, create: isStaff, update: isStaff, delete: isStaff },
  hooks: {
    afterChange: [revalidateCollection(TAGS.faqs)],
    afterDelete: [revalidateCollectionDelete(TAGS.faqs)],
  },
  fields: [
    { name: "question", type: "text", required: true },
    { name: "answer", type: "textarea", required: true },
    {
      type: "row",
      fields: [
        { name: "order", type: "number", defaultValue: 0 },
        { name: "showOnPricing", type: "checkbox", defaultValue: false, label: "Also show on the pricing page" },
      ],
    },
  ],
};
