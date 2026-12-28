import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: "2026-12-28",
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
