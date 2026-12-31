import guidesRaw from "@/content/seo-guides/guides.json";
import { EDITORIAL_GUIDES_ENABLED } from "@/lib/seo-config";

/**
 * Reusable, JSON-backed SEO Guide CMS layer.
 * Owners add, edit, publish, or archive city guides directly in
 * `content/seo-guides/guides.json` without changing application code.
 *
 * Strict indexing guardrail: draft or thin guides (< 3 verified independent cafés)
 * are automatically flagged noindex and excluded from sitemap.xml.
 */

export interface VerifiedCafeListing {
  name: string;
  neighbourhood: string;
  address: string;
  openingHours?: string;
  priceBand?: string;
  googleMapsUrl: string;
  officialWebsiteUrl?: string;
  description: string;
  image?: string;
  imageAlt?: string;
  lastVerified: string;
}

export interface SeoGuideSection {
  heading: string;
  body: string;
}

export interface SeoGuideEntry {
  id: string;
  regionSlug: string;
  slug: string;
  urlPath: string;
  title: string;
  metaTitle?: string;
  metaDescription: string;
  targetKeyword: string;
  secondaryKeywords: string[];
  searchIntent: string;
  city: string;
  district: string;
  state: string;
  regionScope: "haryana" | "india";
  editorialSummary: string;
  sections: SeoGuideSection[];
  verifiedCafes: VerifiedCafeListing[];
  methodology: string;
  images: Array<{ src: string; alt: string }>;
  sources: string[];
  lastUpdated: string;
  status: "draft" | "published";
  indexable: boolean;
  isEditorialGuide: true;
}

const ALL_GUIDES = guidesRaw as SeoGuideEntry[];
const MIN_VERIFIED_CAFES_TO_INDEX = 3;

export function getAllGuides(): SeoGuideEntry[] {
  return ALL_GUIDES;
}

export function getGuidesByRegion(regionSlug: string): SeoGuideEntry[] {
  const normalized = regionSlug.toLowerCase();
  if (normalized === "india") {
    return ALL_GUIDES.filter((g) => g.regionScope === "india");
  }
  if (normalized === "haryana") {
    return ALL_GUIDES.filter(
      (g) => g.regionScope === "haryana" || g.regionSlug === "haryana"
    );
  }
  return ALL_GUIDES.filter((g) => g.regionSlug === normalized);
}

export function getGuide(
  regionSlug: string,
  slug: string
): SeoGuideEntry | undefined {
  return ALL_GUIDES.find(
    (g) =>
      g.regionSlug.toLowerCase() === regionSlug.toLowerCase() &&
      g.slug.toLowerCase() === slug.toLowerCase()
  );
}

export function getGuideForDistrict(
  districtName: string
): SeoGuideEntry | undefined {
  const target = districtName.trim().toLowerCase();
  return getPublishedIndexableGuides().find(
    (g) =>
      g.district.toLowerCase() === target || g.city.toLowerCase() === target
  );
}

export function getAllRegions(): string[] {
  const set = new Set<string>(["india", "haryana"]);
  for (const g of ALL_GUIDES) {
    set.add(g.regionSlug);
  }
  return Array.from(set);
}

/**
 * Only returns guides safe for search indexing and XML sitemap inclusion.
 * Prevents thin/empty drafts from ever being indexed as doorway pages.
 */
export function getPublishedIndexableGuides(): SeoGuideEntry[] {
  if (!EDITORIAL_GUIDES_ENABLED) return [];
  return ALL_GUIDES.filter(
    (g) =>
      g.status === "published" &&
      g.indexable === true &&
      g.verifiedCafes.length >= MIN_VERIFIED_CAFES_TO_INDEX
  );
}

export function isGuideIndexable(guide: SeoGuideEntry): boolean {
  return (
    EDITORIAL_GUIDES_ENABLED &&
    guide.status === "published" &&
    guide.indexable === true &&
    guide.verifiedCafes.length >= MIN_VERIFIED_CAFES_TO_INDEX
  );
}
