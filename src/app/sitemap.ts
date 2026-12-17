import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const routes = ["", "/pricing", "/register", "/contact", "/privacy-policy", "/refund-policy", "/terms-and-conditions"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.includes("policy") || path.includes("terms") ? 0.3 : 0.8,
  }));
}
