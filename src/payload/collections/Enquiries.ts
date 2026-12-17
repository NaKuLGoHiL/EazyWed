import type { CollectionConfig } from "payload";
import { isAdmin } from "../access";
import { leadWorkflowFields, submitted } from "./leadFields";

/** Messages from the website's /contact form. Admins only. */
export const Enquiries: CollectionConfig = {
  slug: "enquiries",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "phone", "service", "status", "createdAt"],
    group: "Leads",
    description: "Submitted through the Contact page.",
  },
  defaultSort: "-createdAt",
  access: { create: isAdmin, read: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    ...leadWorkflowFields,
    {
      type: "row",
      fields: [
        submitted({ name: "name", type: "text", required: true }),
        submitted({ name: "phone", type: "text", required: true }),
      ],
    },
    {
      type: "row",
      fields: [submitted({ name: "email", type: "email" }), submitted({ name: "service", type: "text", required: true })],
    },
    submitted({ name: "message", type: "textarea", required: true }),
  ],
};
