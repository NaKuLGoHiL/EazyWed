import type { CollectionConfig } from "payload";
import { anyone, isStaff } from "../access";
import { slugField } from "../fields/slug";
import { TAGS, revalidateCollection, revalidateCollectionDelete } from "../hooks/revalidate";

export const Categories: CollectionConfig = {
  slug: "categories",
  labels: { singular: "Category", plural: "Categories" },
  admin: { useAsTitle: "title", defaultColumns: ["title", "slug"], group: "Blog" },
  access: { read: anyone, create: isStaff, update: isStaff, delete: isStaff },
  hooks: {
    afterChange: [revalidateCollection(TAGS.posts), revalidateCollection(TAGS.categories)],
    afterDelete: [revalidateCollectionDelete(TAGS.posts), revalidateCollectionDelete(TAGS.categories)],
  },
  fields: [
    { name: "title", type: "text", required: true },
    slugField("title", "Filled in from the title if left empty."),
  ],
};
