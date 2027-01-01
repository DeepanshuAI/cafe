/**
 * Configurable Geo-SEO Operating Mode.
 *
 * - SINGLE_LOCATION_CAFE (default): Optimizes physical LocalBusiness SEO strictly
 *   for one Rewari, Haryana location. Disables unverified branch pages and keeps
 *   unverified city directory drafts out of the search index and sitemap.xml.
 * - MULTI_LOCATION_CAFE: Activates /locations/[slug] exclusively for verified
 *   physical branches stored in VERIFIED_LOCATIONS.
 * - CAFE_DISCOVERY_GUIDE: Enables verified /cafe-guides/ editorial hubs ONLY
 *   when explicitly opted in and backed by first-hand verified listings.
 */

export type SeoMode =
  | "SINGLE_LOCATION_CAFE"
  | "MULTI_LOCATION_CAFE"
  | "CAFE_DISCOVERY_GUIDE";

function resolveSeoMode(): SeoMode {
  const raw = process.env.NEXT_PUBLIC_SEO_MODE?.trim().toUpperCase();
  if (
    raw === "SINGLE_LOCATION_CAFE" ||
    raw === "MULTI_LOCATION_CAFE" ||
    raw === "CAFE_DISCOVERY_GUIDE"
  ) {
    return raw;
  }
  return "SINGLE_LOCATION_CAFE";
}

export const SEO_MODE: SeoMode = resolveSeoMode();

/**
 * Editorial third-party city guides remain disabled (noindex) by default so
 * unverified directory shells never dilute Rewari local authority or risk
 * thin-content classification. Enable explicitly ONLY after verified venues,
 * genuine hours, and original photography are supplied.
 */
export const EDITORIAL_GUIDES_ENABLED =
  SEO_MODE === "CAFE_DISCOVERY_GUIDE" ||
  process.env.NEXT_PUBLIC_ENABLE_CAFE_GUIDES?.trim().toLowerCase() === "true";

export const SEO_MODE_META: Record<
  SeoMode,
  { label: string; summary: string; indexLocations: boolean; indexGuides: boolean }
> = {
  SINGLE_LOCATION_CAFE: {
    label: "Single-Location Café (Rewari, Haryana)",
    summary:
      "Focuses local SEO strictly on EMBER & ORCHID in Rewari, Haryana plus original Coffee Journal education. Unverified third-party city directories remain noindex.",
    indexLocations: false,
    indexGuides: EDITORIAL_GUIDES_ENABLED,
  },
  MULTI_LOCATION_CAFE: {
    label: "Multi-Location Café",
    summary:
      "Enables dedicated /locations/[slug] pages strictly for genuinely operating physical branches with unique NAP, hours, photos, and schema.",
    indexLocations: true,
    indexGuides: EDITORIAL_GUIDES_ENABLED,
  },
  CAFE_DISCOVERY_GUIDE: {
    label: "Café Discovery & Travel Guide",
    summary:
      "Enables editorial /cafe-guides/ hubs separated cleanly from physical café branches. Only verified, published guides with genuine venue details are indexed.",
    indexLocations: false,
    indexGuides: true,
  },
};

export const WEBMASTER_VERIFICATION = {
  /** Served verbatim from /public/google3f7b76571664309b.html (and legacy /googlec5446dfb6f035a7e.html) */
  googleHtmlFile: "/google3f7b76571664309b.html",
  /** Optional env-driven Google HTML meta verification token. */
  googleMetaToken:
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || null,
  /** Optional env-driven meta tag for Bing Webmaster Tools (msvalidate.01). */
  bingMetaToken: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim() || null,
  /** Optional analytics/monitoring IDs (leave unset until real properties exist). */
  ga4MeasurementId: process.env.NEXT_PUBLIC_GA4_ID?.trim() || null,
} as const;

export interface VerifiedBranchLocation {
  slug: string;
  branchName: string;
  city: string;
  district: string;
  state: string;
  neighbourhood: string;
  streetAddress: string;
  postalCode: string;
  countryCode: string;
  phoneE164: string;
  phoneDisplay: string;
  coordinates: { lat: number; lng: number };
  googleMapsUrl: string;
  googleMapsEmbedUrl?: string;
  googleBusinessProfileUrl?: string;
  hours: Array<{
    dayOfWeek: string;
    label: string;
    opens: string | null;
    closes: string | null;
  }>;
  interiorImage: string;
  interiorImageAlt: string;
  localNotes: string;
  nearbyLandmarks: string[];
  menuAvailabilityNote: string;
  verified: true;
  lastVerified: string;
}

/**
 * Add ONLY real, physically operating café branches here when SEO_MODE is set
 * to MULTI_LOCATION_CAFE. Never reuse one branch's address, phone, or photos
 * for another branch.
 */
export const VERIFIED_LOCATIONS: VerifiedBranchLocation[] = [];

export function getIndexableLocations(): VerifiedBranchLocation[] {
  if (SEO_MODE !== "MULTI_LOCATION_CAFE") return [];
  return VERIFIED_LOCATIONS.filter((loc) => loc.verified);
}

/**
 * Local SEO anchors for EMBER & ORCHID in Model Town, Rewari, Haryana.
 */
export const SINGLE_LOCATION_LOCAL_SEO = {
  verified: true,
  targetDistrict: "Rewari",
  targetState: "Haryana",
  nearbyAreas: [
    "Model Town, Rewari",
    "Sector 1, Rewari",
    "Sector 3, Rewari",
    "Sector 4, Rewari",
    "Brass Market, Rewari",
  ],
  nearbyLandmarks: [
    "Model Town Park",
    "Brass Market Road",
    "Rewari Junction Railway Station",
  ],
  localNote:
    "Located at 14 Brass Market Road, Model Town, Rewari (Haryana 123401), serving guests across Model Town, Sectors 1–4, and Southern Haryana.",
} as const;
