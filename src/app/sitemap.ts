import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

const pages = [
  "",
  "/about",
  "/services",
  "/tarot",
  "/consult",
  "/contact",
  "/privacy",
  "/terms",
  "/astrologers/naveen",
  "/astrologers/nishu",
  "/astrologers/nitin",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of siteConfig.locales) {
    for (const page of pages) {
      entries.push({
        url: `${siteConfig.url}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: page === "" ? "weekly" : "monthly",
        priority: page === "" ? 1 : 0.8,
      });
    }
  }

  return entries;
}
