import type { MetadataRoute } from "next";
import { SECTIONS, STATIC_PAGES } from "@/lib/constants";
import { isDemoMode, listPublishedSlugs, listSentEditions } from "@/lib/data/public";
import { siteUrl } from "@/lib/env";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: "daily", priority: 1 },
    ...SECTIONS.map((section) => ({
      url: `${siteUrl}/${section.slug}`,
      changeFrequency: "daily" as const,
      priority: 0.9,
    })),
    { url: `${siteUrl}/newsletter`, changeFrequency: "weekly", priority: 0.8 },
    ...STATIC_PAGES.map((page) => ({
      url: `${siteUrl}/${page.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];

  // Demonstration content is never listed for search engines.
  if (isDemoMode) return base;

  const [articles, editions] = await Promise.all([listPublishedSlugs(5000), listSentEditions(200)]);

  return [
    ...base,
    ...articles
      .filter((a) => !a.is_demo)
      .map((a) => ({
        url: `${siteUrl}/articles/${a.slug}`,
        lastModified: a.updated_at,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    ...editions
      .filter((e) => !e.is_demo)
      .map((e) => ({
        url: `${siteUrl}/newsletter/${e.slug}`,
        lastModified: e.sent_at ?? e.updated_at,
        changeFrequency: "yearly" as const,
        priority: 0.4,
      })),
  ];
}
