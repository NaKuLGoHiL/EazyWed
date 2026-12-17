import type { GlobalConfig } from "payload";
import { anyone, isStaff } from "../access";
import { TAGS, revalidateGlobal } from "../hooks/revalidate";

export const Homepage: GlobalConfig = {
  slug: "homepage",
  label: "Home page",
  admin: { group: "Content" },
  access: { read: anyone, update: isStaff },
  hooks: { afterChange: [revalidateGlobal(TAGS.homepage)] },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Hero",
          fields: [
            { name: "heroEyebrow", label: "Small label", type: "text", required: true },
            {
              name: "heroHeadline",
              label: "Headline lines",
              type: "array",
              required: true,
              minRows: 1,
              maxRows: 3,
              admin: { description: "Each item is one line. Wrap a word in *asterisks* to set it in italic." },
              fields: [{ name: "line", type: "text", required: true }],
            },
            { name: "heroBody", label: "Paragraph", type: "textarea", required: true },
          ],
        },
        {
          label: "Stat cards",
          fields: [
            {
              name: "stats",
              type: "array",
              minRows: 1,
              maxRows: 4,
              admin: { description: "Only true facts. The last card is shown dark." },
              fields: [
                {
                  type: "row",
                  fields: [
                    {
                      name: "icon",
                      type: "select",
                      required: true,
                      defaultValue: "heart",
                      options: [
                        { label: "Calendar", value: "calendar" },
                        { label: "Heart", value: "heart" },
                        { label: "Document", value: "file" },
                        { label: "Video", value: "video" },
                      ],
                    },
                    { name: "label", type: "text", required: true },
                    { name: "value", type: "text", required: true },
                  ],
                },
                {
                  type: "row",
                  fields: [
                    {
                      name: "countTo",
                      type: "number",
                      admin: { description: "Optional: animate counting up to this number." },
                    },
                    { name: "suffix", type: "text", admin: { description: "e.g. “+”" } },
                    { name: "href", label: "Link", type: "text" },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "Founder",
          fields: [
            {
              name: "founderParagraphs",
              type: "array",
              required: true,
              minRows: 1,
              fields: [{ name: "text", type: "textarea", required: true }],
            },
          ],
        },
      ],
    },
  ],
};
