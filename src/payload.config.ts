import path from "path";
import { fileURLToPath } from "url";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import sharp from "sharp";
import { monthlyReportEndpoint } from "./payload/endpoints/monthlyReport";
import { CandidateFiles } from "./payload/collections/CandidateFiles";
import { Candidates } from "./payload/collections/Candidates";
import { Categories } from "./payload/collections/Categories";
import { Enquiries } from "./payload/collections/Enquiries";
import { Faqs } from "./payload/collections/Faqs";
import { Media } from "./payload/collections/Media";
import { Posts } from "./payload/collections/Posts";
import { Registrations } from "./payload/collections/Registrations";
import { Services } from "./payload/collections/Services";
import { Testimonials } from "./payload/collections/Testimonials";
import { Users } from "./payload/collections/Users";
import { Homepage } from "./payload/globals/Homepage";
import { SiteSettings } from "./payload/globals/SiteSettings";
import { seed } from "./payload/seed";
import { migrations } from "./migrations";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

if (!process.env.PAYLOAD_SECRET) {
  throw new Error("PAYLOAD_SECRET is missing. Copy .env.example to .env and fill it in.");
}

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: " · EazyWed Admin" },
    // Built-in avatar instead of Gravatar (which sends a hash of the admin email to a third party)
    avatar: "default",
    // Always the light, brand-themed look (src/app/(payload)/custom.scss)
    theme: "light",
    dateFormat: "d MMM yyyy, h:mm a",
    components: {
      graphics: {
        Logo: "/payload/components/Logo",
        Icon: "/payload/components/Icon",
      },
      providers: ["/payload/components/AdminFonts"],
      beforeLogin: ["/payload/components/BeforeLogin"],
      beforeDashboard: ["/payload/components/Dashboard"],
      // The left sidebar is replaced by a floating "dynamic island" bar at the top
      Nav: "/payload/components/IslandNav",
      views: {
        pipeline: { Component: "/payload/views/Pipeline", path: "/pipeline", meta: { title: "Pipeline" } },
        matchFinder: { Component: "/payload/views/MatchFinder", path: "/match-finder", meta: { title: "Match finder" } },
        reports: { Component: "/payload/views/Reports", path: "/reports", meta: { title: "Reports" } },
      },
    },
  },
  collections: [
    Services,
    Faqs,
    Testimonials,
    Media,
    Posts,
    Categories,
    Registrations,
    Enquiries,
    Candidates,
    CandidateFiles,
    Users,
  ],
  editor: lexicalEditor(),
  endpoints: [monthlyReportEndpoint],
  globals: [Homepage, SiteSettings],
  graphQL: { disable: true },
  secret: process.env.PAYLOAD_SECRET,
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  // SQLite for local development. Deploying (e.g. to Vercel) needs a hosted
  // database such as Postgres — see README.
  // The schema is managed by migrations in src/migrations in every environment:
  // after changing a collection or global, run `npm run migrate:create`.
  db: sqliteAdapter({
    client: { url: process.env.DATABASE_URL || "file:./eazywed.db" },
    push: false,
    // Applied automatically when the production server starts
    prodMigrations: migrations,
  }),
  sharp,
  onInit: async (payload) => {
    await seed(payload);
  },
});
