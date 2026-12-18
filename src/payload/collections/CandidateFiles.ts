import type { CollectionConfig } from "payload";
import { isAdmin } from "../access";

/**
 * Private uploads for candidates (photos, biodata PDFs).
 * Unlike Media, nothing here is public: files are served only to admins.
 */
export const CandidateFiles: CollectionConfig = {
  slug: "candidate-files",
  labels: { singular: "Candidate file", plural: "Candidate files" },
  admin: { group: "Matchmaking", hidden: ({ user }) => (user as { role?: string } | null)?.role !== "admin" },
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  upload: {
    staticDir: "private-media",
    mimeTypes: ["image/*", "application/pdf"],
    imageSizes: [{ name: "thumb", width: 400 }],
  },
  fields: [{ name: "caption", type: "text" }],
};
