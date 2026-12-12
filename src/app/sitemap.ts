import type { MetadataRoute } from "next";
import { features, SITE } from "@/content/site";
import { getPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/demo", "/pricing", "/support", "/changelog", "/blog", "/privacy", "/terms", "/refund", ...features.map((f) => `/features/${f.slug}`)];
  return [...pages.map((p) => ({ url: `${SITE.url}${p}` })), ...getPosts().map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: p.date }))];
}
