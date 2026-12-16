import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// change this date whenever the page content actually changes
const LAST_UPDATED = "2026-12-16";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
    },
    // add /about, /contact, /products here once those pages are built
  ];
}