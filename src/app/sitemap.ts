import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getPosts } from "@/lib/cms";

const routes = ["", "/pricing", "/faq", "/register", "/contact", "/blog", "/privacy-policy", "/refund-policy", "/terms-and-conditions"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  return [
    ...routes.map((path) => ({
      url: `${site.url}${path}`,
      changeFrequency: (path === "" || path === "/blog" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: path === "" ? 1 : path.includes("policy") || path.includes("terms") ? 0.3 : 0.8,
    })),
    ...posts.map((p) => ({
      url: `${site.url}/blog/${p.slug}`,
      lastModified: p.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
