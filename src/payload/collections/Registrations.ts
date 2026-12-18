import type { CollectionConfig } from "payload";
import { isAdmin } from "../access";
import { STAGE_LABEL } from "@/lib/crm";
import { asDate, asDateTime, exportXlsxEndpoint } from "../endpoints/exportXlsx";
import { toCandidateEndpoint } from "../endpoints/toCandidate";
import { leadWorkflowFields, submitted } from "./leadFields";

/** Registrations from the website's /register form. Admins only. */
export const Registrations: CollectionConfig = {
  slug: "registrations",
  admin: {
    useAsTitle: "fullName",
    defaultColumns: ["fullName", "phone", "lookingFor", "service", "status", "followUpAt", "createdAt"],
    components: { beforeListTable: [{ path: "/payload/components/ExportButton", clientProps: { collectionSlug: "registrations" } }] },
    group: "Leads",
    description: "Submitted through the Register page. Update the status as you follow up.",
  },
  defaultSort: "-createdAt",
  endpoints: [
    toCandidateEndpoint,
    exportXlsxEndpoint("registrations", "Registrations", [
      { header: "Submitted", value: (d) => asDateTime(d.createdAt) },
      { header: "Name", width: 24, value: (d) => d.fullName },
      { header: "Gender", value: (d) => d.gender },
      { header: "Date of birth", value: (d) => d.dateOfBirth },
      { header: "Marital status", value: (d) => d.maritalStatus },
      { header: "Phone", value: (d) => d.phone },
      { header: "Religion / caste", width: 22, value: (d) => d.religionCaste },
      { header: "Height", value: (d) => d.height },
      { header: "Education", width: 22, value: (d) => d.education },
      { header: "Occupation", width: 22, value: (d) => d.occupation },
      { header: "Address", width: 32, value: (d) => d.address },
      { header: "Looking for", value: (d) => d.lookingFor },
      { header: "City / community", width: 22, value: (d) => d.cityCommunity },
      { header: "Service", width: 24, value: (d) => d.service },
      { header: "Preferences", width: 40, value: (d) => d.preferences },
      { header: "Family contact", width: 22, value: (d) => d.contactName },
      { header: "Family contact phone", value: (d) => d.contactPhone },
    { header: "Stage", value: (d) => STAGE_LABEL[String(d.status)] ?? d.status },
    { header: "Follow up on", value: (d) => asDate(d.followUpAt) },
    { header: "Amount received (₹)", value: (d) => (typeof d.amountPaid === "number" ? d.amountPaid : "") },
    { header: "Signed on", value: (d) => asDate(d.signedAt) },
    { header: "Notes", width: 40, value: (d) => d.notes },
    ]),
  ],
  access: { create: isAdmin, read: isAdmin, update: isAdmin, delete: isAdmin },
  hooks: {
    beforeChange: [
      // Keep the list title in sync; partial updates (e.g. status only) fall back to the saved name.
      ({ data, originalDoc }) => {
        const first = data.firstName ?? originalDoc?.firstName;
        const last = data.lastName ?? originalDoc?.lastName;
        return { ...data, fullName: [first, last].filter(Boolean).join(" ") };
      },
    ],
  },
  fields: [
    ...leadWorkflowFields,
    {
      name: "createCandidate",
      type: "ui",
      admin: { position: "sidebar", components: { Field: "/payload/components/CreateCandidateButton" } },
    },
    { name: "fullName", type: "text", admin: { hidden: true } },
    {
      type: "collapsible",
      label: "About the candidate",
      fields: [
        {
          type: "row",
          fields: [
            submitted({ name: "firstName", type: "text", required: true }),
            submitted({ name: "lastName", type: "text", required: true }),
          ],
        },
        {
          type: "row",
          fields: [
            submitted({ name: "gender", type: "text", required: true }),
            submitted({ name: "dateOfBirth", type: "text", required: true }),
            submitted({ name: "maritalStatus", type: "text", required: true }),
          ],
        },
        submitted({ name: "phone", type: "text", required: true }),
      ],
    },
    {
      type: "collapsible",
      label: "Background",
      fields: [
        {
          type: "row",
          fields: [
            submitted({ name: "religionCaste", label: "Religion / caste", type: "text", required: true }),
            submitted({ name: "height", type: "text", required: true }),
          ],
        },
        {
          type: "row",
          fields: [
            submitted({ name: "education", type: "text", required: true }),
            submitted({ name: "occupation", type: "text", required: true }),
          ],
        },
        submitted({ name: "address", type: "textarea", required: true }),
      ],
    },
    {
      type: "collapsible",
      label: "Preferences",
      fields: [
        {
          type: "row",
          fields: [
            submitted({ name: "lookingFor", type: "text", required: true }),
            submitted({ name: "cityCommunity", label: "City / community", type: "text" }),
            submitted({ name: "service", type: "text", admin: { components: { Cell: "/payload/components/ServiceCell" } } }),
          ],
        },
        submitted({ name: "preferences", type: "textarea", required: true }),
      ],
    },
    {
      type: "collapsible",
      label: "Point of contact",
      fields: [
        {
          type: "row",
          fields: [
            submitted({ name: "contactName", type: "text", required: true }),
            submitted({ name: "contactPhone", type: "text", required: true }),
          ],
        },
        submitted({ name: "consent", type: "checkbox", required: true }),
      ],
    },
  ],
};
