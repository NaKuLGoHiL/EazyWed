import type { CollectionConfig } from "payload";
import { isAdmin } from "../access";
import { leadWorkflowFields, submitted } from "./leadFields";

/** Registrations from the website's /register form. Admins only. */
export const Registrations: CollectionConfig = {
  slug: "registrations",
  admin: {
    useAsTitle: "fullName",
    defaultColumns: ["fullName", "phone", "lookingFor", "service", "status", "createdAt"],
    group: "Leads",
    description: "Submitted through the Register page. Update the status as you follow up.",
  },
  defaultSort: "-createdAt",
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
