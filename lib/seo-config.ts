/**
 * Configurable Geo-SEO Operating Mode.
 *
 * - SINGLE_LOCATION_CAFE (default): Optimizes strictly around one real physical
 *   address. Disables fake branch pages and keeps editorial draft guides out of
 *   the search index and XML sitemap.
 * - MULTI_LOCATION_CAFE: Activates /locations/[slug] exclusively for real,
 *   verified physical branches stored in VERIFIED_LOCATIONS.
 * - CAFE_DISCOVERY_GUIDE: Activates /cafe-guides/ editorial hubs and only
 *   indexes guides that are status="published", indexable=true, and verified.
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

export const SEO_MODE_META: Record<
  SeoMode,
  { label: string; summary: string; indexLocations: boolean; indexGuides: boolean }
> = {
  SINGLE_LOCATION_CAFE: {
    label: "Single-Location Café",
    summary:
      "Focuses local SEO strictly on one verified physical address and Google Business Profile. No branch pages or speculative city pages are indexed.",
    indexLocations: false,
    indexGuides: false,
  },
  MULTI_LOCATION_CAFE: {
    label: "Multi-Location Café",
    summary:
      "Enables dedicated /locations/[slug] pages strictly for genuinely operating physical branches with unique NAP, hours, photos, and schema.",
    indexLocations: true,
    indexGuides: false,
  },
  CAFE_DISCOVERY_GUIDE: {
    label: "Café Discovery & Travel Guide",
    summary:
      "Enables editorial /cafe-guides/ hubs separated cleanly from physical café branches. Only verified, published guides are indexed.",
    indexLocations: false,
    indexGuides: true,
  },
};

export const WEBMASTER_VERIFICATION = {
  /** Served verbatim from /public/googlec5446dfb6f035a7e.html */
  googleHtmlFile: "/googlec5446dfb6f035a7e.html",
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
 * Optional local SEO landmark & area anchors for SINGLE_LOCATION_CAFE mode.
 * Populate ONLY with real facts near your actual verified café address.
 */
export const SINGLE_LOCATION_LOCAL_SEO = {
  verified: true,
  targetDistrict: "Rewari",
  targetState: "Haryana",
  nearbyAreas: [
    "Model Town, Rewari",
    "Sector 4 & Sector 5, Rewari",
    "Circular Road, Rewari",
    "Bawal",
    "Dharuhera",
  ],
  nearbyLandmarks: [
    "Rewari Junction Railway Station",
    "Rewari Heritage Steam Locomotive Museum",
    "Brass Market, Rewari",
  ],
  localNote:
    "Sample local area anchors around Model Town, Rewari, Haryana. Update with exact nearby landmarks if your physical café opens at a different street address.",
} as const;
