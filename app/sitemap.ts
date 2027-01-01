import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { COFFEE_JOURNAL_ARTICLES } from "@/lib/coffee-journal-data";
import { getIndexableLocations, SEO_MODE } from "@/lib/seo-config";
import { getPublishedIndexableGuides } from "@/lib/seo-content-cms";

export default function sitemap(): MetadataRoute.Sitemap {
  const coreLastModified = new Date("2027-01-01");

  const coreEntries: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: coreLastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/menu"),
      lastModified: coreLastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/coffee-journal"),
      lastModified: coreLastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    ...COFFEE_JOURNAL_ARTICLES.map((article) => ({
      url: absoluteUrl(`/coffee-journal/${article.slug}`),
      lastModified: new Date(article.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: absoluteUrl("/our-story"),
      lastModified: coreLastModified,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: absoluteUrl("/visit"),
      lastModified: coreLastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  // Mode 2: MULTI_LOCATION_CAFE — add verified physical branches only.
  const locationEntries: MetadataRoute.Sitemap =
    SEO_MODE === "MULTI_LOCATION_CAFE"
      ? [
          ...(getIndexableLocations().length > 0
            ? [
                {
                  url: absoluteUrl("/locations"),
                  lastModified: coreLastModified,
                  changeFrequency: "weekly" as const,
                  priority: 0.85,
                },
              ]
            : []),
          ...getIndexableLocations().map((branch) => ({
            url: absoluteUrl(`/locations/${branch.slug}`),
            lastModified: new Date(branch.lastVerified),
            changeFrequency: "weekly" as const,
            priority: 0.85,
          })),
        ]
      : [];

  // Editorial discovery guides — index hub + regional Haryana/India hubs + verified published guides
  // (single-city region wrappers remain noindex to prevent 1-item page cannibalization).
  const publishedGuides = getPublishedIndexableGuides();
  const hasHaryanaGuides = publishedGuides.some(
    (g) => g.regionScope === "haryana"
  );
  const hasIndiaGuides = publishedGuides.some((g) => g.regionScope === "india");

  const guideEntries: MetadataRoute.Sitemap =
    publishedGuides.length > 0
      ? [
          {
            url: absoluteUrl("/cafe-guides"),
            lastModified: coreLastModified,
            changeFrequency: "weekly",
            priority: 0.85,
          },
          ...(hasHaryanaGuides
            ? [
                {
                  url: absoluteUrl("/cafe-guides/haryana"),
                  lastModified: coreLastModified,
                  changeFrequency: "weekly" as const,
                  priority: 0.85,
                },
              ]
            : []),
          ...(hasIndiaGuides
            ? [
                {
                  url: absoluteUrl("/cafe-guides/india"),
                  lastModified: coreLastModified,
                  changeFrequency: "weekly" as const,
                  priority: 0.8,
                },
              ]
            : []),
          ...publishedGuides.map((guide) => ({
            url: absoluteUrl(guide.urlPath),
            lastModified: new Date(guide.lastUpdated),
            changeFrequency: "monthly" as const,
            priority: 0.8,
          })),
        ]
      : [];

  return [...coreEntries, ...locationEntries, ...guideEntries];
}
