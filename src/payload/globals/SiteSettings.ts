import type { GlobalConfig } from "payload";
import { anyone, isStaff } from "../access";
import { TAGS, revalidateGlobal } from "../hooks/revalidate";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Contact & social",
  admin: { group: "Settings", description: "Contact details used across the whole website." },
  access: { read: anyone, update: isStaff },
  hooks: { afterChange: [revalidateGlobal(TAGS.siteSettings)] },
  fields: [
    {
      type: "row",
      fields: [
        { name: "phoneDisplay", label: "Phone (as shown)", type: "text", required: true },
        {
          name: "phoneNumber",
          label: "Phone (digits, with country code)",
          type: "text",
          required: true,
          admin: { description: "e.g. 919224448860 — used for call and WhatsApp links." },
          validate: (v: unknown) => (/^\d{8,15}$/.test(String(v ?? "")) ? true : "Digits only, with the country code."),
        },
      ],
    },
    { name: "email", type: "email", required: true },
    {
      name: "addressLines",
      label: "Address",
      type: "array",
      required: true,
      minRows: 1,
      fields: [{ name: "line", type: "text", required: true }],
    },
    {
      name: "mapQuery",
      type: "text",
      required: true,
      admin: { description: "What to search on Google Maps for the contact-page map." },
    },
    {
      name: "hours",
      label: "Office hours",
      type: "text",
      admin: { description: "Optional. Shown on the contact page when filled in." },
    },
    {
      name: "whatsappMessage",
      type: "text",
      required: true,
      admin: { description: "The pre-filled message when visitors tap a WhatsApp button." },
    },
    {
      name: "social",
      type: "array",
      fields: [
        {
          type: "row",
          fields: [
            { name: "label", type: "text", required: true },
            { name: "handle", type: "text" },
            { name: "url", type: "text", required: true },
          ],
        },
      ],
    },
  ],
};
