import type { CollectionConfig } from "payload";
import { isAdmin } from "../access";
import { STAGE_LABEL } from "@/lib/crm";
import { asDateTime, asDate, exportXlsxEndpoint } from "../endpoints/exportXlsx";
import { leadWorkflowFields, submitted } from "./leadFields";

/** Messages from the website's /contact form. Admins only. */
export const Enquiries: CollectionConfig = {
  slug: "enquiries",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "phone", "service", "status", "followUpAt", "createdAt"],
    components: { beforeListTable: [{ path: "/payload/components/ExportButton", clientProps: { collectionSlug: "enquiries" } }] },
    group: "Leads",
    description: "Submitted through the Contact page.",
  },
  defaultSort: "-createdAt",
  endpoints: [
    exportXlsxEndpoint("enquiries", "Enquiries", [
      { header: "Submitted", value: (d) => asDateTime(d.createdAt) },
      { header: "Name", width: 24, value: (d) => d.name },
      { header: "Phone", value: (d) => d.phone },
      { header: "Email", width: 26, value: (d) => d.email },
      { header: "Service", width: 24, value: (d) => d.service },
      { header: "Message", width: 50, value: (d) => d.message },
    { header: "Stage", value: (d) => STAGE_LABEL[String(d.status)] ?? d.status },
    { header: "Follow up on", value: (d) => asDate(d.followUpAt) },
    { header: "Amount received (₹)", value: (d) => (typeof d.amountPaid === "number" ? d.amountPaid : "") },
    { header: "Signed on", value: (d) => asDate(d.signedAt) },
    { header: "Notes", width: 40, value: (d) => d.notes },
    ]),
  ],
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
