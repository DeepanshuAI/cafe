/**
 * Central business configuration for EMBER & ORCHID.
 *
 * Configured with sample/imaginary Model Town, Rewari, Haryana storefront
 * details and standard Indian café INR pricing for live demonstration.
 * Replace with real owner venue details before Google Business Profile verification.
 */

export type DayKey =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export interface OpeningHourRule {
  day: DayKey;
  label: string;
  schemaDay: string;
  /** 24-hour "HH:MM" format, or null when closed/unverified. */
  opens: string | null;
  closes: string | null;
  note?: string;
}

export interface ReviewItem {
  id: string;
  quote: string;
  authorLabel: string;
  platform: string;
  /** Leave null until verified rating data is connected. */
  rating: number | null;
  dateLabel: string;
  isPlaceholder: boolean;
}

export interface LocalFaqItem {
  question: string;
  answer: string;
}

const DEFAULT_PRODUCTION_SITE_URL = "https://cafe-green-seven.vercel.app";

function resolveSiteUrl(): string {
  const explicit =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    const withProto = vercelProd.startsWith("http")
      ? vercelProd
      : `https://${vercelProd}`;
    return withProto.replace(/\/+$/, "");
  }

  const vercelPreview = process.env.VERCEL_URL?.trim();
  if (vercelPreview) {
    const withProto = vercelPreview.startsWith("http")
      ? vercelPreview
      : `https://${vercelPreview}`;
    return withProto.replace(/\/+$/, "");
  }

  return DEFAULT_PRODUCTION_SITE_URL;
}

const RESOLVED_SITE_URL = resolveSiteUrl();

export const IS_USING_DEFAULT_VERCEL_URL = RESOLVED_SITE_URL.endsWith(".vercel.app");

export const SITE_CONFIG = {
  brandName: "EMBER & ORCHID",
  brandShort: "E&O",
  positioning: "A little escape from the ordinary.",
  description:
    "EMBER & ORCHID is a contemporary specialty coffee shop and breakfast café in Rewari, Haryana — serving single-origin espresso, ceremonial matcha, baked pastries, desserts, and seasonal plates.",
  /** Set NEXT_PUBLIC_SITE_URL if migrating to a custom domain. */
  siteUrl: RESOLVED_SITE_URL,
  locale: "en-IN",
  ogLocale: "en_IN",
  themeColor: "#241A16",
  backgroundColor: "#F5EFE5",
} as const;

export const BUSINESS_CONFIG = {
  /** Set to false only once final storefront photography and reviews are live. */
  isUsingPlaceholderBusinessDetails: true,
  isUsingPlaceholderMenu: false,
  isUsingPlaceholderPhotography: true,
  isUsingPlaceholderReviews: true,

  /** Menu prices in Indian Rupees (₹). */
  showMenuPrices: true,
  currencyCode: "INR",
  currencySymbol: "₹",

  /**
   * Confirmed Model Town, Rewari, Haryana location details (sample/imaginary).
   */
  address: {
    cityConfirmed: true,
    verified: true,
    street: "14 Brass Market Road" as string | null,
    neighbourhood: "Model Town" as string | null,
    targetArea: "Model Town, Rewari",
    city: "Rewari",
    district: "Rewari",
    state: "Haryana",
    country: "India",
    countryCode: "IN",
    postalCode: "123401" as string | null,
    displayLine1: "14 Brass Market Road, Model Town",
    displayLine2: "Rewari, Haryana 123401, India",
    shortLabel: "Model Town, Rewari · Haryana",
  },

  /** Approximate WGS84 coordinates for Rewari, Haryana. */
  coordinates: {
    verified: true,
    lat: 28.192 as number | null,
    lng: 76.6191 as number | null,
  },

  /** Sample/illustrative RFC-safe contact details for demo use. */
  contact: {
    verified: true,
    phoneE164: "+919000000108" as string | null,
    phoneDisplay: "+91 90000 00108",
    email: "hello@emberandorchid.example" as string | null,
    emailDisplay: "hello@emberandorchid.example",
  },

  links: {
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=28.1920,76.6191" as string | null,
    googleMapsEmbedUrl: null as string | null,
    instagramUrl: "https://www.instagram.com/emberandorchid.rewari/" as string | null,
    instagramHandle: "@emberandorchid.rewari" as string | null,
    reservationSystemUrl: null as string | null,
  },

  priceRange: "₹₹" as string | null,

  /** Opening hours in IST (`Asia/Kolkata`). */
  hours: {
    verified: true,
    timeZone: "Asia/Kolkata",
    summaryPlaceholder: "Open Daily · 08:30 – 22:00",
    schedule: [
      {
        day: "monday",
        label: "Monday",
        schemaDay: "Monday",
        opens: "08:30",
        closes: "22:00",
        note: "All-day coffee & breakfast kitchen",
      },
      {
        day: "tuesday",
        label: "Tuesday",
        schemaDay: "Tuesday",
        opens: "08:30",
        closes: "22:00",
        note: "All-day coffee & breakfast kitchen",
      },
      {
        day: "wednesday",
        label: "Wednesday",
        schemaDay: "Wednesday",
        opens: "08:30",
        closes: "22:00",
        note: "All-day coffee & breakfast kitchen",
      },
      {
        day: "thursday",
        label: "Thursday",
        schemaDay: "Thursday",
        opens: "08:30",
        closes: "22:00",
        note: "All-day coffee & breakfast kitchen",
      },
      {
        day: "friday",
        label: "Friday",
        schemaDay: "Friday",
        opens: "08:30",
        closes: "22:00",
        note: "Evening coffee & desserts",
      },
      {
        day: "saturday",
        label: "Saturday",
        schemaDay: "Saturday",
        opens: "08:30",
        closes: "22:00",
        note: "Weekend brunch & evening service",
      },
      {
        day: "sunday",
        label: "Sunday",
        schemaDay: "Sunday",
        opens: "08:30",
        closes: "22:00",
        note: "Weekend brunch & evening service",
      },
    ] as OpeningHourRule[],
  },

  visitNotes: {
    parking:
      "Street-side parking available along Brass Market Road, Model Town; two-wheeler and compact car bays adjacent to Model Town Park.",
    accessibility:
      "Step-free ground-floor entrance, wide oak seating aisles, and an accessible washroom near the main espresso room.",
    seating:
      "42 indoor travertine and oak seats with calm daytime acoustics, reading corners, and complimentary Wi-Fi.",
    reservations:
      "Walk-ins are welcome daily; enquiries submitted here are visit requests awaiting confirmation from the café team.",
  },
} as const;

/**
 * Canonical single-object view matching standard businessConfig conventions.
 */
export const businessConfig = {
  name: SITE_CONFIG.brandName,
  website: SITE_CONFIG.siteUrl,
  address: BUSINESS_CONFIG.address.street ?? "",
  neighbourhood: BUSINESS_CONFIG.address.neighbourhood ?? "",
  city: BUSINESS_CONFIG.address.city,
  district: BUSINESS_CONFIG.address.district,
  state: BUSINESS_CONFIG.address.state,
  country: BUSINESS_CONFIG.address.country,
  phone: BUSINESS_CONFIG.contact.phoneE164 ?? "",
  email: BUSINESS_CONFIG.contact.email ?? "",
  openingHours: BUSINESS_CONFIG.hours.verified
    ? BUSINESS_CONFIG.hours.schedule
    : [],
  branches: [] as string[],
  menuUrl: `${SITE_CONFIG.siteUrl}/menu`,
  socialLinks: [
    BUSINESS_CONFIG.links.instagramUrl,
    BUSINESS_CONFIG.links.googleMapsUrl,
  ].filter((v): v is string => Boolean(v)),
  coordinates:
    BUSINESS_CONFIG.coordinates.verified &&
    BUSINESS_CONFIG.coordinates.lat !== null &&
    BUSINESS_CONFIG.coordinates.lng !== null
      ? {
          lat: BUSINESS_CONFIG.coordinates.lat,
          lng: BUSINESS_CONFIG.coordinates.lng,
        }
      : null,
};

export const REVIEWS_CONFIG = {
  /** Populate only with real verified customer reviews once live. */
  verifiedPlatformName: null as string | null,
  verifiedAverageRating: null as number | null,
  verifiedReviewCount: null as number | null,
  googleReviewsUrl: null as string | null,
  items: [] as ReviewItem[],
} as const;

export const NAVIGATION_LINKS = [
  { label: "Menu", href: "/menu" },
  { label: "Coffee Journal", href: "/coffee-journal" },
  { label: "Our Story", href: "/our-story" },
  { label: "Visit", href: "/visit" },
] as const;

export const LOCAL_FAQS: LocalFaqItem[] = [
  {
    question: "Where is Ember & Orchid in Rewari, Haryana?",
    answer:
      "Ember & Orchid is located at 14 Brass Market Road, Model Town, Rewari, Haryana 123401, with step-free ground-floor seating near Model Town Park.",
  },
  {
    question: "What coffee, breakfast, and dessert options do you serve in Rewari?",
    answer:
      "Our menu features single-origin double espresso (₹180), Smoked Cardamom Cortado (₹240), Single-Origin Hand Pour (₹260), ceremonial whisked matcha (₹320), laminated breakfast pastries (from ₹280), sourdough tartines (from ₹340), and desserts including our 70% Espresso Ganache Torte (₹380).",
  },
  {
    question: "Do I need a reservation for breakfast or evening coffee?",
    answer:
      "Walk-ins are welcome daily for coffee, morning breakfast, and evening desserts. For group gatherings or preferred tables, submit a visit enquiry on this page and our café team will follow up.",
  },
  {
    question: "Do you offer dairy-free, vegetarian, or gluten-conscious choices?",
    answer:
      "Yes. Our Menu page marks vegetarian, vegan, oat-milk, and allergen disclosures across coffee, matcha, pastries, desserts, and sourdough plates. Please confirm kitchen cross-contact practices directly with staff before ordering.",
  },
  {
    question: "What makes Ember & Orchid distinct for specialty coffee in Rewari?",
    answer:
      "Every shot of single-origin espresso is weighed to order, cold brew steeps slowly over 12 to 24 hours, ceremonial matcha is whisked at balanced temperatures, and laminated breakfast pastries and dark chocolate desserts are served in a calm, unhurried room in Model Town.",
  },
  {
    question: "What are your opening hours in Rewari?",
    answer:
      "We open daily from 8:30 AM to 10:00 PM IST (Monday through Sunday), serving espresso, matcha, morning breakfast viennoiserie, and evening desserts.",
  },
];

function parseMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function format12Hour(hhmm: string): string {
  const [hRaw, m] = hhmm.split(":").map(Number);
  const period = hRaw >= 12 ? "PM" : "AM";
  const h = hRaw % 12 === 0 ? 12 : hRaw % 12;
  return `${h}:${String(m).padStart(2, "0")} ${period}`;
}

export interface LiveOpeningStatus {
  isVerified: boolean;
  isOpen: boolean;
  label: string;
  detail: string;
}

/**
 * Computes live open/closed state from verified business hours in the café's timezone.
 * When hours are not yet verified, returns an honest pending status instead of guessing.
 */
export function getOpeningStatus(now: Date = new Date()): LiveOpeningStatus {
  if (!BUSINESS_CONFIG.hours.verified) {
    return {
      isVerified: false,
      isOpen: false,
      label: "Hours pending confirmation",
      detail: "Visit details",
    };
  }

  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: BUSINESS_CONFIG.hours.timeZone,
      weekday: "long",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const weekday = (
      parts.find((p) => p.type === "weekday")?.value || "monday"
    ).toLowerCase() as DayKey;
    const hourPart = parts.find((p) => p.type === "hour")?.value || "00";
    const minutePart = parts.find((p) => p.type === "minute")?.value || "00";
    const currentMinutes = (Number(hourPart) % 24) * 60 + Number(minutePart);

    const todayRule = BUSINESS_CONFIG.hours.schedule.find(
      (r) => r.day === weekday
    );
    if (todayRule?.opens && todayRule?.closes) {
      const openMin = parseMinutes(todayRule.opens);
      const closeMin = parseMinutes(todayRule.closes);
      if (currentMinutes >= openMin && currentMinutes < closeMin) {
        return {
          isVerified: true,
          isOpen: true,
          label: "Open now",
          detail: `Until ${format12Hour(todayRule.closes)}`,
        };
      }
      if (currentMinutes < openMin) {
        return {
          isVerified: true,
          isOpen: false,
          label: "Closed now",
          detail: `Opens today at ${format12Hour(todayRule.opens)}`,
        };
      }
    }

    const dayOrder: DayKey[] = [
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday",
      "sunday",
    ];
    const idx = dayOrder.indexOf(weekday);
    for (let offset = 1; offset <= 7; offset++) {
      const nextDay = dayOrder[(idx + offset) % 7];
      const rule = BUSINESS_CONFIG.hours.schedule.find((r) => r.day === nextDay);
      if (rule?.opens) {
        return {
          isVerified: true,
          isOpen: false,
          label: "Closed now",
          detail: `Opens ${offset === 1 ? "tomorrow" : rule.label} at ${format12Hour(rule.opens)}`,
        };
      }
    }
  } catch {
    // Fall through gracefully if Intl timezone is unrecognized.
  }

  return {
    isVerified: false,
    isOpen: false,
    label: "Hours available on Visit page",
    detail: "Check schedule",
  };
}

export function hasVerifiedCity(): boolean {
  return Boolean(
    BUSINESS_CONFIG.address.cityConfirmed && BUSINESS_CONFIG.address.city
  );
}

export function hasVerifiedFullNap(): boolean {
  return Boolean(
    BUSINESS_CONFIG.address.verified &&
      BUSINESS_CONFIG.address.street &&
      BUSINESS_CONFIG.address.city
  );
}

export function getVerifiedCityState(): string | null {
  if (!BUSINESS_CONFIG.address.cityConfirmed || !BUSINESS_CONFIG.address.city) {
    return null;
  }
  return BUSINESS_CONFIG.address.state
    ? `${BUSINESS_CONFIG.address.city}, ${BUSINESS_CONFIG.address.state}`
    : BUSINESS_CONFIG.address.city;
}

export function getLocationLabel(): string {
  const { street, neighbourhood, city, state, verified, shortLabel } =
    BUSINESS_CONFIG.address;
  if (verified && city) {
    const parts = [neighbourhood, city, state].filter(Boolean);
    return parts.join(", ");
  }
  if (verified && street) {
    return street;
  }
  return shortLabel;
}
