import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { pages } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({
    url: new URL(p.href, siteUrl).toString(),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: p.href === "/" ? 1 : 0.7,
  }));
}
