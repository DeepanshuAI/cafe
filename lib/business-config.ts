/**
 * Central business configuration for EMBER & ORCHID.
 *
 * NOTE: Currently populated with IMAGINARY / SAMPLE business details for
 * Rewari, Haryana (at owner request) to demonstrate full local SEO, NAP,
 * live hours, and CafeOrCoffeeShop JSON-LD output. Replace with real verified
 * business information before live Google Business Profile verification.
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
  /** 24-hour "HH:MM" format, or null when closed. */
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

const PLACEHOLDER_SITE_URL = "https://emberandorchid.example";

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

  return PLACEHOLDER_SITE_URL;
}

const RESOLVED_SITE_URL = resolveSiteUrl();

export const IS_USING_PLACEHOLDER_SITE_URL =
  RESOLVED_SITE_URL === PLACEHOLDER_SITE_URL ||
  RESOLVED_SITE_URL.includes(".example");

export const SITE_CONFIG = {
  brandName: "EMBER & ORCHID",
  brandShort: "E&O",
  positioning: "A little escape from the ordinary.",
  description:
    "EMBER & ORCHID is a contemporary specialty café in Model Town, Rewari, Haryana — serving single-origin espresso, ceremonial matcha, laminated pastries, and seasonal plates.",
  /** Set NEXT_PUBLIC_SITE_URL in production so canonicals, sitemap, and OG tags resolve to the live domain. */
  siteUrl: RESOLVED_SITE_URL,
  locale: "en-IN",
  ogLocale: "en_IN",
  themeColor: "#241A16",
  backgroundColor: "#F5EFE5",
} as const;

export const BUSINESS_CONFIG = {
  /** Imaginary / sample business details active (set false when replaced with real venue facts). */
  isUsingPlaceholderBusinessDetails: true,
  isUsingPlaceholderMenu: true,
  isUsingPlaceholderPhotography: true,
  isUsingPlaceholderReviews: true,

  showMenuPrices: true,
  currencyCode: "INR",
  currencySymbol: "₹",

  /** Sample / imaginary Rewari, Haryana address for demonstration. */
  address: {
    verified: true,
    street: "14 Brass Market Road, Model Town",
    neighbourhood: "Model Town",
    city: "Rewari",
    district: "Rewari",
    state: "Haryana",
    country: "India",
    countryCode: "IN",
    postalCode: "123401",
    displayLine1: "14 Brass Market Road, Model Town",
    displayLine2: "Rewari, Haryana 123401, India",
    shortLabel: "Model Town, Rewari, Haryana",
  },

  /** Approximate Rewari town-center coordinates (sample / imaginary venue pin). */
  coordinates: {
    verified: true,
    lat: 28.192 as number | null,
    lng: 76.6191 as number | null,
  },

  /** Sample / imaginary contact details (obviously synthetic number & .example domain). */
  contact: {
    verified: true,
    phoneE164: "+919000000108",
    phoneDisplay: "+91 90000 00108",
    email: "hello@emberandorchid.example",
    emailDisplay: "hello@emberandorchid.example",
  },

  links: {
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Model+Town+Rewari+Haryana+123401" as
        | string
        | null,
    /** Leave embed URL null unless you configure a real Google Maps Embed API key / share embed. */
    googleMapsEmbedUrl: null as string | null,
    instagramUrl:
      "https://www.instagram.com/emberandorchid.rewari/" as string | null,
    instagramHandle: "@emberandorchid.rewari" as string | null,
    reservationSystemUrl: null as string | null,
  },

  priceRange: "₹₹",

  hours: {
    verified: true,
    timeZone: "Asia/Kolkata",
    summaryPlaceholder: "Daily 8:30 AM – 10:30 PM IST",
    schedule: [
      {
        day: "monday",
        label: "Monday",
        schemaDay: "Monday",
        opens: "08:30",
        closes: "22:00",
      },
      {
        day: "tuesday",
        label: "Tuesday",
        schemaDay: "Tuesday",
        opens: "08:30",
        closes: "22:00",
      },
      {
        day: "wednesday",
        label: "Wednesday",
        schemaDay: "Wednesday",
        opens: "08:30",
        closes: "22:00",
      },
      {
        day: "thursday",
        label: "Thursday",
        schemaDay: "Thursday",
        opens: "08:30",
        closes: "22:00",
      },
      {
        day: "friday",
        label: "Friday",
        schemaDay: "Friday",
        opens: "08:30",
        closes: "22:30",
      },
      {
        day: "saturday",
        label: "Saturday",
        schemaDay: "Saturday",
        opens: "08:30",
        closes: "22:30",
      },
      {
        day: "sunday",
        label: "Sunday",
        schemaDay: "Sunday",
        opens: "09:00",
        closes: "22:00",
      },
    ] as OpeningHourRule[],
  },

  visitNotes: {
    parking:
      "Street-side two-wheeler and car bays along Model Town Circular Road, a 5-minute drive from Rewari Junction.",
    accessibility:
      "Ground-level entrance with wide doorway clearance, cushioned banquette seating, and step-free restroom access.",
    seating:
      "42 indoor stoneware & smoked oak seats, quiet reading corner, and complimentary Wi-Fi for morning sessions.",
    reservations:
      "Enquiries submitted here are visit requests awaiting confirmation from the café team.",
  },
} as const;

/**
 * Canonical single-object view matching standard businessConfig conventions.
 */
export const businessConfig = {
  name: SITE_CONFIG.brandName,
  website: SITE_CONFIG.siteUrl,
  address: BUSINESS_CONFIG.address.street,
  neighbourhood: BUSINESS_CONFIG.address.neighbourhood,
  city: BUSINESS_CONFIG.address.city,
  district: BUSINESS_CONFIG.address.district,
  state: BUSINESS_CONFIG.address.state,
  country: BUSINESS_CONFIG.address.country,
  phone: BUSINESS_CONFIG.contact.phoneE164,
  email: BUSINESS_CONFIG.contact.email,
  openingHours: BUSINESS_CONFIG.hours.schedule,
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
  { label: "Haryana Guides", href: "/cafe-guides/haryana" },
  { label: "Coffee Journal", href: "/coffee-journal" },
  { label: "Our Story", href: "/our-story" },
  { label: "Visit", href: "/visit" },
] as const;

export const LOCAL_FAQS: LocalFaqItem[] = [
  {
    question: "Do I need a reservation to visit Ember & Orchid in Rewari?",
    answer:
      "Walk-in guests are welcome throughout the day. For groups of 5 or more, you can send a visit enquiry through the form on this page—please note it sends a request awaiting team confirmation rather than an instant table booking.",
  },
  {
    question: "Where is Ember & Orchid located in Rewari?",
    answer:
      "We are listed at 14 Brass Market Road, Model Town, Rewari, Haryana 123401 (sample demo address), near Model Town Circular Road and roughly 10 minutes from the Rewari Heritage Steam Locomotive Museum.",
  },
  {
    question: "Do you offer dairy-free, vegetarian, or gluten-conscious options?",
    answer:
      "Yes. Our menu marks vegetarian, vegan, oat-milk, and allergen disclosures across espresso drinks, ceremonial matcha, viennoiserie, desserts, and sourdough tartines. Please alert our barista team to any severe allergies when ordering.",
  },
  {
    question: "Can I view your full coffee and food menu online?",
    answer:
      "Yes—browse espresso drinks, ceremonial matcha, signature pours, breakfast viennoiserie, desserts, and all-day sourdough plates on the Menu page, complete with dietary filters and a print-friendly view.",
  },
  {
    question: "What are your opening hours in Rewari?",
    answer:
      "We are open Monday through Thursday from 8:30 AM to 10:00 PM, Friday and Saturday from 8:30 AM to 10:30 PM, and Sunday from 9:00 AM to 10:00 PM IST.",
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
 * Computes live open/closed state from business hours in the café's timezone.
 */
export function getOpeningStatus(now: Date = new Date()): LiveOpeningStatus {
  if (!BUSINESS_CONFIG.hours.verified) {
    return {
      isVerified: false,
      isOpen: false,
      label: "Opening hours coming soon",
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
    BUSINESS_CONFIG.address.verified && BUSINESS_CONFIG.address.city
  );
}

export function getVerifiedCityState(): string | null {
  if (!BUSINESS_CONFIG.address.verified || !BUSINESS_CONFIG.address.city) {
    return null;
  }
  return BUSINESS_CONFIG.address.state
    ? `${BUSINESS_CONFIG.address.city}, ${BUSINESS_CONFIG.address.state}`
    : BUSINESS_CONFIG.address.city;
}

export function getLocationLabel(): string {
  const { street, neighbourhood, city, state, verified } =
    BUSINESS_CONFIG.address;
  if (verified && city) {
    const parts = [neighbourhood, city, state].filter(Boolean);
    return parts.join(", ");
  }
  if (verified && street) {
    return street;
  }
  return BUSINESS_CONFIG.address.shortLabel;
}
