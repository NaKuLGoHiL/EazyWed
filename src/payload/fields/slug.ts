import type { Field } from "payload";
import { slugify } from "@/lib/text";

/**
 * A URL slug filled in from another field (e.g. the title) when left empty,
 * and always normalised to lower-case-with-dashes.
 */
export function slugField(from: string, description: string): Field {
  return {
    name: "slug",
    type: "text",
    required: true,
    unique: true,
    index: true,
    admin: { position: "sidebar", description },
    hooks: {
      beforeValidate: [
        ({ value, data }) => {
          const source = typeof value === "string" && value.trim() ? value : (data?.[from] as string | undefined);
          return source ? slugify(source) : value;
        },
      ],
    },
  };
}
