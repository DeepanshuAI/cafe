/**
 * Central business configuration for EMBER & ORCHID.
 *
 * Replace every value flagged as placeholder / unverified before launching.
 * Structured data (lib/schema.ts), opening status badges, contact links,
 * and legal pages read from this single source of truth so unverified facts
 * are never fabricated in visible copy or JSON-LD markup.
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

export const SITE_CONFIG = {
  brandName: "EMBER & ORCHID",
  brandShort: "E&O",
  positioning: "A little escape from the ordinary.",
  description:
    "EMBER & ORCHID is a contemporary neighbourhood café shaped around thoughtfully brewed coffee, seasonal plates, and quiet rituals worth lingering over.",
  /** Set NEXT_PUBLIC_SITE_URL in production so canonicals, sitemap, and OG tags resolve correctly. */
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://emberandorchid.example"
  ).replace(/\/+$/, ""),
  locale: "en",
  themeColor: "#241A16",
  backgroundColor: "#F5EFE5",
} as const;

export const BUSINESS_CONFIG = {
  isUsingPlaceholderBusinessDetails: true,
  isUsingPlaceholderMenu: true,
  isUsingPlaceholderPhotography: true,
  isUsingPlaceholderReviews: true,

  /** Set to the live location city & neighbourhood to activate local SEO keywords and schema address fields. */
  address: {
    verified: false,
    street: null as string | null,
    neighbourhood: null as string | null,
    city: null as string | null,
    region: null as string | null,
    postalCode: null as string | null,
    countryCode: null as string | null,
    displayLine1: "[Street Address — Edit in lib/business-config.ts]",
    displayLine2: "[Neighbourhood, City, Postal Code]",
    shortLabel: "Neighbourhood Café · Location pending",
  },

  /** Add verified WGS84 latitude/longitude once confirmed. Never invent coordinates. */
  coordinates: {
    verified: false,
    lat: null as number | null,
    lng: null as number | null,
  },

  contact: {
    verified: false,
    phoneE164: null as string | null,
    phoneDisplay: "[Add verified phone number]",
    email: null as string | null,
    emailDisplay: "[Add verified email address]",
  },

  links: {
    /** Provide real Google Maps share URL or place link once verified. */
    googleMapsUrl: null as string | null,
    /** Provide real Google Maps embed iframe URL once verified. */
    googleMapsEmbedUrl: null as string | null,
    instagramUrl: null as string | null,
    instagramHandle: "[@yourhandle]",
    /** External booking link if you connect Resy, SevenRooms, OpenTable, etc. */
    reservationSystemUrl: null as string | null,
    /** Server-side webhook URL read in /api/enquiry via process.env.ENQUIRY_WEBHOOK_URL. */
  },

  priceRange: null as string | null, // e.g. "$$" once pricing is finalized

  /** Set verified: true and update opens/closes with real café hours & IANA timezone. */
  hours: {
    verified: false,
    timeZone: "UTC",
    summaryPlaceholder: "Hours to be confirmed prior to opening",
    schedule: [
      {
        day: "monday",
        label: "Monday",
        schemaDay: "Monday",
        opens: null,
        closes: null,
        note: "Confirm hours",
      },
      {
        day: "tuesday",
        label: "Tuesday",
        schemaDay: "Tuesday",
        opens: null,
        closes: null,
        note: "Confirm hours",
      },
      {
        day: "wednesday",
        label: "Wednesday",
        schemaDay: "Wednesday",
        opens: null,
        closes: null,
        note: "Confirm hours",
      },
      {
        day: "thursday",
        label: "Thursday",
        schemaDay: "Thursday",
        opens: null,
        closes: null,
        note: "Confirm hours",
      },
      {
        day: "friday",
        label: "Friday",
        schemaDay: "Friday",
        opens: null,
        closes: null,
        note: "Confirm hours",
      },
      {
        day: "saturday",
        label: "Saturday",
        schemaDay: "Saturday",
        opens: null,
        closes: null,
        note: "Confirm hours",
      },
      {
        day: "sunday",
        label: "Sunday",
        schemaDay: "Sunday",
        opens: null,
        closes: null,
        note: "Confirm hours",
      },
    ] as OpeningHourRule[],
  },

  visitNotes: {
    parking:
      "Replace with verified street parking, bike rack, or nearby transit details before launch.",
    accessibility:
      "Replace with verified step-free entrance, seating, and restroom accessibility details.",
    seating:
      "Replace with verified seating capacity, outdoor terrace availability, and Wi-Fi / laptop policy.",
    reservations:
      "No live booking engine is connected yet. Enquiries submitted here are requests awaiting confirmation by the café team.",
  },
} as const;

export const REVIEWS_CONFIG = {
  /** Populate only when connected to verified Google Reviews or approved guest feedback. */
  verifiedPlatformName: null as string | null,
  verifiedAverageRating: null as number | null,
  verifiedReviewCount: null as number | null,
  googleReviewsUrl: null as string | null,
  items: [
    {
      id: "placeholder-review-1",
      quote:
        "Reserved for a verified guest review describing the morning light, espresso balance, or unhurried atmosphere at Ember & Orchid.",
      authorLabel: "Guest Attribution Placeholder",
      platform: "Google Reviews (Pending)",
      rating: null,
      dateLabel: "Editable slot 01",
      isPlaceholder: true,
    },
    {
      id: "placeholder-review-2",
      quote:
        "Reserved for an authentic review highlighting seasonal pastries, signature drinks, or hospitality from your actual guests.",
      authorLabel: "Guest Attribution Placeholder",
      platform: "Google Reviews (Pending)",
      rating: null,
      dateLabel: "Editable slot 02",
      isPlaceholder: true,
    },
    {
      id: "placeholder-review-3",
      quote:
        "Reserved for a real neighbourhood regular’s note once verified customer feedback is ready to publish with permission.",
      authorLabel: "Guest Attribution Placeholder",
      platform: "Platform (Pending)",
      rating: null,
      dateLabel: "Editable slot 03",
      isPlaceholder: true,
    },
  ] as ReviewItem[],
} as const;

export const NAVIGATION_LINKS = [
  { label: "Menu", href: "/menu" },
  { label: "Our Story", href: "/our-story" },
  { label: "Visit", href: "/visit" },
] as const;

export const LOCAL_FAQS: LocalFaqItem[] = [
  {
    question: "Do I need a reservation to visit Ember & Orchid?",
    answer:
      "Final walk-in and reservation policies will be confirmed before launch. Until a live booking engine is connected, you can send a visit or group enquiry through the form on this page—please note it is a request rather than a confirmed booking.",
  },
  {
    question: "Where is the café located and how do I get there?",
    answer:
      "Verified street address, map pin, nearby transit stops, and parking notes are maintained in lib/business-config.ts and will appear automatically across the site and structured data once finalized.",
  },
  {
    question: "Do you offer dairy-free, vegetarian, or gluten-conscious options?",
    answer:
      "Our sample menu marks dietary guidance such as vegetarian, vegan options, and nut or gluten disclosures. Because kitchen preparation practices vary, please verify final allergen details directly with the café team prior to ordering.",
  },
  {
    question: "Can I view your full menu before visiting?",
    answer:
      "Yes—browse all categories including coffee, matcha and tea, signature drinks, breakfast, desserts, and all-day bites on the dedicated Menu page, complete with a print-friendly view.",
  },
  {
    question: "What are your opening hours?",
    answer:
      "Opening hours are marked as pending confirmation until final café schedules are published. Check back here or reach out once contact details are live.",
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
 * When hours are not yet verified, honestly returns a pending status instead of guessing.
 */
export function getOpeningStatus(now: Date = new Date()): LiveOpeningStatus {
  if (!BUSINESS_CONFIG.hours.verified) {
    return {
      isVerified: false,
      isOpen: false,
      label: "Hours pending confirmation",
      detail: "View visit details",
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

export function getLocationLabel(): string {
  const { street, neighbourhood, city, verified } = BUSINESS_CONFIG.address;
  if (verified && city) {
    return neighbourhood ? `${neighbourhood}, ${city}` : city;
  }
  if (verified && street) {
    return street;
  }
  return BUSINESS_CONFIG.address.shortLabel;
}
