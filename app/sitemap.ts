import type { MetadataRoute } from "next";
import { visibleCatalogue } from "@/data/catalog";
import { getMarkdownEntries } from "@/lib/markdown";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/music`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/live`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/journal`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/press`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/purchase-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.2 }
  ];

  const releaseRoutes: MetadataRoute.Sitemap = visibleCatalogue.map((release) => ({
    url: `${SITE_URL}/music/${release.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8
  }));

  const journalRoutes: MetadataRoute.Sitemap = getMarkdownEntries("journal").map((entry) => ({
    url: `${SITE_URL}/journal/${entry.slug}`,
    lastModified: new Date(entry.date),
    changeFrequency: "yearly",
    priority: 0.6
  }));

  const pressRoutes: MetadataRoute.Sitemap = getMarkdownEntries("press").map((entry) => ({
    url: `${SITE_URL}/press/${entry.slug}`,
    lastModified: new Date(entry.date),
    changeFrequency: "yearly",
    priority: 0.6
  }));

  return [...staticRoutes, ...releaseRoutes, ...journalRoutes, ...pressRoutes];
}
