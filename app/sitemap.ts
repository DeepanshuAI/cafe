import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { getIndexableLocations, SEO_MODE } from "@/lib/seo-config";
import { getPublishedIndexableGuides } from "@/lib/seo-content-cms";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-23");

  const coreEntries: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/menu"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/our-story"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/visit"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/privacy"),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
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
                  lastModified,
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

  // Mode 3: CAFE_DISCOVERY_GUIDE — add ONLY published, indexable, verified guides.
  const publishedGuides = getPublishedIndexableGuides();
  const guideRegions = Array.from(
    new Set(publishedGuides.map((g) => g.regionSlug))
  );

  const guideEntries: MetadataRoute.Sitemap =
    SEO_MODE === "CAFE_DISCOVERY_GUIDE" && publishedGuides.length > 0
      ? [
          {
            url: absoluteUrl("/cafe-guides"),
            lastModified,
            changeFrequency: "weekly",
            priority: 0.8,
          },
          ...guideRegions.map((region) => ({
            url: absoluteUrl(`/cafe-guides/${region}`),
            lastModified,
            changeFrequency: "weekly" as const,
            priority: 0.75,
          })),
          ...publishedGuides.map((guide) => ({
            url: absoluteUrl(guide.urlPath),
            lastModified: new Date(guide.lastUpdated),
            changeFrequency: "monthly" as const,
            priority: 0.7,
          })),
        ]
      : [];

  return [...coreEntries, ...locationEntries, ...guideEntries];
}
