import { BUSINESS_CONFIG, SITE_CONFIG } from "@/lib/business-config";
import type { JournalArticle } from "@/lib/coffee-journal-data";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/lib/menu-data";
import {
  SINGLE_LOCATION_LOCAL_SEO,
  type VerifiedBranchLocation,
} from "@/lib/seo-config";
import type { SeoGuideEntry } from "@/lib/seo-content-cms";
import { absoluteUrl } from "@/lib/seo";

/**
 * Generates clean, valid Schema.org JSON-LD graphs strictly from verified config
 * and visible site content. Never emits fabricated ratings, reviews, coordinates,
 * telephone numbers, or addresses, and omits LocalBusiness / CafeOrCoffeeShop
 * until a verified physical street address exists (preventing Rich Results errors).
 */

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildOrganizationSchema(): Record<string, unknown> {
  const sameAs = [
    BUSINESS_CONFIG.links.instagramUrl,
    BUSINESS_CONFIG.links.googleMapsUrl,
  ].filter((v): v is string => Boolean(v));

  const org: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_CONFIG.siteUrl}/#organization`,
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.siteUrl,
    slogan: SITE_CONFIG.positioning,
    description: SITE_CONFIG.description,
    logo: absoluteUrl("/icon.svg"),
  };

  if (sameAs.length > 0) {
    org.sameAs = sameAs;
  }

  return org;
}

export function buildWebSiteSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_CONFIG.siteUrl}/#website`,
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.siteUrl,
    description: SITE_CONFIG.description,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${SITE_CONFIG.siteUrl}/#organization`,
    },
  };
}

/**
 * Emits CafeOrCoffeeShop JSON-LD ONLY when a verified street address and city exist.
 * Google Rich Results Test requires `address` on LocalBusiness subtypes; omitting
 * the node while address verification is pending prevents invalid schema errors.
 */
export function buildCafeLocalBusinessSchema(): Record<string, unknown> | null {
  if (
    !BUSINESS_CONFIG.address.verified ||
    !BUSINESS_CONFIG.address.street ||
    !BUSINESS_CONFIG.address.city
  ) {
    return null;
  }

  const addr: Record<string, unknown> = {
    "@type": "PostalAddress",
    streetAddress: BUSINESS_CONFIG.address.street,
    addressLocality: BUSINESS_CONFIG.address.city,
    addressCountry: BUSINESS_CONFIG.address.countryCode || "IN",
  };
  if (BUSINESS_CONFIG.address.state) {
    addr.addressRegion = BUSINESS_CONFIG.address.state;
  }
  if (BUSINESS_CONFIG.address.postalCode) {
    addr.postalCode = BUSINESS_CONFIG.address.postalCode;
  }

  const node: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    "@id": `${SITE_CONFIG.siteUrl}/#cafe`,
    name: SITE_CONFIG.brandName,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.siteUrl,
    image: [
      absoluteUrl("/images/hero-cafe-interior.jpg"),
      absoluteUrl("/images/brand-intro-ritual.jpg"),
    ],
    address: addr,
    hasMenu: absoluteUrl("/menu"),
    servesCuisine: ["Specialty Coffee", "Ceremonial Matcha", "Bakery & Café"],
    acceptsReservations: Boolean(BUSINESS_CONFIG.links.reservationSystemUrl),
    parentOrganization: {
      "@id": `${SITE_CONFIG.siteUrl}/#organization`,
    },
  };

  if (BUSINESS_CONFIG.priceRange) {
    node.priceRange = BUSINESS_CONFIG.priceRange;
  }

  if (BUSINESS_CONFIG.contact.verified && BUSINESS_CONFIG.contact.phoneE164) {
    node.telephone = BUSINESS_CONFIG.contact.phoneE164;
  }

  if (BUSINESS_CONFIG.contact.verified && BUSINESS_CONFIG.contact.email) {
    node.email = BUSINESS_CONFIG.contact.email;
  }

  if (
    BUSINESS_CONFIG.coordinates.verified &&
    BUSINESS_CONFIG.coordinates.lat !== null &&
    BUSINESS_CONFIG.coordinates.lng !== null
  ) {
    node.geo = {
      "@type": "GeoCoordinates",
      latitude: BUSINESS_CONFIG.coordinates.lat,
      longitude: BUSINESS_CONFIG.coordinates.lng,
    };
  }

  if (BUSINESS_CONFIG.hours.verified) {
    const specs = BUSINESS_CONFIG.hours.schedule
      .filter((r) => r.opens && r.closes)
      .map((r) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: r.schemaDay,
        opens: r.opens,
        closes: r.closes,
      }));
    if (specs.length > 0) {
      node.openingHoursSpecification = specs;
    }
  }

  if (BUSINESS_CONFIG.links.googleMapsUrl) {
    node.hasMap = BUSINESS_CONFIG.links.googleMapsUrl;
  }

  const sameAs = [
    BUSINESS_CONFIG.links.instagramUrl,
    BUSINESS_CONFIG.links.googleMapsUrl,
  ].filter((v): v is string => Boolean(v));
  if (sameAs.length > 0) {
    node.sameAs = sameAs;
  }

  if (
    SINGLE_LOCATION_LOCAL_SEO.verified &&
    SINGLE_LOCATION_LOCAL_SEO.nearbyAreas.length > 0
  ) {
    node.areaServed = SINGLE_LOCATION_LOCAL_SEO.nearbyAreas.map((area) => ({
      "@type": "Place",
      name: area,
    }));
  }

  return node;
}

/**
 * Generates branch-specific CafeOrCoffeeShop schema exclusively for genuinely
 * operating physical branches in MULTI_LOCATION_CAFE mode.
 */
export function buildBranchLocalBusinessSchema(
  branch: VerifiedBranchLocation
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    "@id": `${absoluteUrl(`/locations/${branch.slug}`)}#branch`,
    name: `${SITE_CONFIG.brandName} — ${branch.branchName}`,
    url: absoluteUrl(`/locations/${branch.slug}`),
    image: absoluteUrl(branch.interiorImage),
    telephone: branch.phoneE164,
    hasMenu: absoluteUrl("/menu"),
    hasMap: branch.googleMapsUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: branch.streetAddress,
      addressLocality: branch.city,
      addressRegion: branch.state,
      postalCode: branch.postalCode,
      addressCountry: branch.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: branch.coordinates.lat,
      longitude: branch.coordinates.lng,
    },
    openingHoursSpecification: branch.hours
      .filter((h) => h.opens && h.closes)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.dayOfWeek,
        opens: h.opens,
        closes: h.closes,
      })),
    parentOrganization: {
      "@id": `${SITE_CONFIG.siteUrl}/#organization`,
    },
  };
}

/**
 * Generates Article (+ optional ItemList) schema for editorial café guides.
 * Deliberately NEVER uses CafeOrCoffeeShop / LocalBusiness so third-party
 * cafés are never misrepresented as EMBER & ORCHID branches.
 */
export function buildEditorialGuideSchema(
  guide: SeoGuideEntry
): Record<string, unknown> {
  const imageUrls =
    guide.images.length > 0
      ? guide.images.map((img) => absoluteUrl(img.src))
      : [absoluteUrl("/images/hero-cafe-interior.jpg")];

  const article: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.metaDescription,
    url: absoluteUrl(guide.urlPath),
    mainEntityOfPage: absoluteUrl(guide.urlPath),
    image: imageUrls,
    datePublished: guide.lastUpdated,
    dateModified: guide.lastUpdated,
    inLanguage: "en-IN",
    author: {
      "@id": `${SITE_CONFIG.siteUrl}/#organization`,
    },
    about: {
      "@type": "Place",
      name: `${guide.city}, ${guide.state}, India`,
    },
    publisher: {
      "@id": `${SITE_CONFIG.siteUrl}/#organization`,
    },
  };

  if (guide.verifiedCafes.length > 0) {
    article.mainEntity = {
      "@type": "ItemList",
      name: guide.title,
      itemListElement: guide.verifiedCafes.map((cafe, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: cafe.name,
        url: cafe.officialWebsiteUrl || cafe.googleMapsUrl,
      })),
    };
  }

  return article;
}

export function buildJournalArticleSchema(
  article: JournalArticle
): Record<string, unknown> {
  const url = absoluteUrl(`/coffee-journal/${article.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    url,
    mainEntityOfPage: url,
    image: [absoluteUrl(article.image)],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: "en-IN",
    author: {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.siteUrl}/#organization`,
      name: SITE_CONFIG.brandName,
    },
    publisher: {
      "@id": `${SITE_CONFIG.siteUrl}/#organization`,
    },
  };
}

export function buildCollectionPageSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: absoluteUrl(path),
    inLanguage: "en-IN",
    isPartOf: {
      "@id": `${SITE_CONFIG.siteUrl}/#website`,
    },
  };
}

export function buildMenuSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${SITE_CONFIG.siteUrl}/menu#menu`,
    name: `${SITE_CONFIG.brandName} Café Menu`,
    url: absoluteUrl("/menu"),
    mainEntityOfPage: absoluteUrl("/menu"),
    inLanguage: "en-IN",
    description:
      "Seasonal café menu featuring single-origin coffee, ceremonial matcha, signature drinks, breakfast viennoiserie, desserts, and all-day sourdough plates.",
    hasMenuSection: MENU_CATEGORIES.map((category) => ({
      "@type": "MenuSection",
      name: category.label,
      description: category.description,
      hasMenuItem: MENU_ITEMS.filter((item) => item.category === category.id).map(
        (item) => ({
          "@type": "MenuItem",
          name: item.name,
          description: item.description,
          ...(BUSINESS_CONFIG.showMenuPrices && item.price !== null
            ? {
                offers: {
                  "@type": "Offer",
                  price: item.price,
                  priceCurrency: BUSINESS_CONFIG.currencyCode,
                },
              }
            : {}),
        })
      ),
    })),
  };
}

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(
  entries: BreadcrumbEntry[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: entries.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: absoluteUrl(entry.path),
    })),
  };
}
