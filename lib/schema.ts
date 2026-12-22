import { BUSINESS_CONFIG, SITE_CONFIG } from "@/lib/business-config";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/lib/menu-data";
import { absoluteUrl } from "@/lib/seo";

/**
 * Generates clean, valid Schema.org JSON-LD graphs strictly from verified config
 * and visible site content. Never emits fabricated ratings, reviews, coordinates,
 * telephone numbers, or addresses.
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
    inLanguage: "en",
    publisher: {
      "@id": `${SITE_CONFIG.siteUrl}/#organization`,
    },
  };
}

export function buildCafeLocalBusinessSchema(): Record<string, unknown> {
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
    hasMenu: absoluteUrl("/menu"),
    servesCuisine: ["Specialty Coffee", "Artisan Bakery", "Contemporary Café"],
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

  if (BUSINESS_CONFIG.address.verified) {
    const addr: Record<string, unknown> = {
      "@type": "PostalAddress",
    };
    if (BUSINESS_CONFIG.address.street) {
      addr.streetAddress = BUSINESS_CONFIG.address.street;
    }
    if (BUSINESS_CONFIG.address.city) {
      addr.addressLocality = BUSINESS_CONFIG.address.city;
    }
    if (BUSINESS_CONFIG.address.region) {
      addr.addressRegion = BUSINESS_CONFIG.address.region;
    }
    if (BUSINESS_CONFIG.address.postalCode) {
      addr.postalCode = BUSINESS_CONFIG.address.postalCode;
    }
    if (BUSINESS_CONFIG.address.countryCode) {
      addr.addressCountry = BUSINESS_CONFIG.address.countryCode;
    }
    if (Object.keys(addr).length > 1) {
      node.address = addr;
    }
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

  return node;
}

export function buildMenuSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${SITE_CONFIG.siteUrl}/menu#menu`,
    name: `${SITE_CONFIG.brandName} Sample Menu`,
    url: absoluteUrl("/menu"),
    description:
      "Editable café menu featuring coffee, ceremonial matcha, signature drinks, breakfast, desserts, and all-day bites.",
    hasMenuSection: MENU_CATEGORIES.map((category) => ({
      "@type": "MenuSection",
      name: category.label,
      description: category.description,
      hasMenuItem: MENU_ITEMS.filter((item) => item.category === category.id).map(
        (item) => ({
          "@type": "MenuItem",
          name: item.name,
          description: item.description,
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
