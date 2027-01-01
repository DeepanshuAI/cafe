# EMBER & ORCHID — Geo-SEO Deployment Checklist

## 1. Environment Variables (Hosting Dashboard)
Set these variables in your production deployment dashboard (e.g., Vercel Environment Variables) **before** requesting indexing in Google Search Console:
- `NEXT_PUBLIC_SITE_URL`: Live canonical origin without trailing slash (e.g., `https://cafe-green-seven.vercel.app` or your custom domain once connected).
  - *Default behavior*: Resolved automatically in priority order: `NEXT_PUBLIC_SITE_URL` / `SITE_URL` -> `VERCEL_PROJECT_PRODUCTION_URL` -> `VERCEL_URL` -> `https://cafe-green-seven.vercel.app`.
- `NEXT_PUBLIC_SEO_MODE`:
  - `SINGLE_LOCATION_CAFE` *(default)* — optimizes around one verified physical café address plus `/coffee-journal` educational content.
  - `MULTI_LOCATION_CAFE` — activates `/locations/[slug]` exclusively for real, verified physical branches added to `VERIFIED_LOCATIONS` in `lib/seo-config.ts`.
  - `CAFE_DISCOVERY_GUIDE` — activates `/cafe-guides/` indexing exclusively for entries in `content/seo-guides/guides.json` where `status === "published"`, `indexable === true`, and `verifiedCafes.length > 0`.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` *(optional)* — adds `<meta name="google-site-verification" ...>` in addition to `/public/googlec5446dfb6f035a7e.html`.
- `NEXT_PUBLIC_BING_SITE_VERIFICATION` *(optional)* — populates `<meta name="msvalidate.01" ...>` for Bing Webmaster Tools.
- `NEXT_PUBLIC_GA4_ID` *(optional)* — loads GA4 non-blockingly and enables `menu_category_select`, `directions_click`, `phone_click`, `email_click`, and `enquiry_submit` conversion events.
- `ENQUIRY_WEBHOOK_URL` *(server-side)* — forwards `/api/enquiry` visit requests to your real café inbox or CRM.

## 2. Replace Placeholder Business Facts (`lib/business-config.ts`)
Update `BUSINESS_CONFIG` with verified facts (never fabricate addresses, numbers, or hours):
- `address`: set `verified: true`, `street`, `neighbourhood`, `city`, `district`, `state`, `postalCode`, `displayLine1`, `displayLine2`, `shortLabel`.
  - *Automatic SEO activation*: Once `address.verified = true` and `city` is populated, homepage/menu/visit page `<title>`, descriptions, H1s, visible NAP blocks, and `CafeOrCoffeeShop` JSON-LD `PostalAddress` activate automatically.
- `coordinates`: set `verified: true`, `lat`, and `lng`.
- `contact`: set `verified: true`, `phoneE164`, `phoneDisplay`, `email`, `emailDisplay`.
- `links`: add verified `googleMapsUrl`, `googleMapsEmbedUrl`, and `instagramUrl`.
- `hours`: set `verified: true`, keep `timeZone: "Asia/Kolkata"`, and set exact `opens`/`closes` times.
- `showMenuPrices`: keep `false` until real INR prices are populated in `lib/menu-data.ts`, then set `true`.
- `REVIEWS_CONFIG`: populate `items`, `verifiedAverageRating`, and `verifiedReviewCount` only from real verified customer reviews with permission.

Edit `lib/seo-config.ts` → `SINGLE_LOCATION_LOCAL_SEO`:
- Set `verified: true`, `targetDistrict`, `targetState`, `nearbyAreas`, and `nearbyLandmarks` near your real café address.

## 3. Google Search Console & Bing Verification
1. Confirm `https://<your-domain>/googlec5446dfb6f035a7e.html` returns HTTP `200` with `google-site-verification: googlec5446dfb6f035a7e.html`.
2. Confirm `https://<your-domain>/robots.txt` points `Sitemap:` to your live domain (not `.example` or a preview `.vercel.app` URL).
3. Submit `https://<your-domain>/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
4. Run **URL Inspection** on `/`, `/menu`, `/coffee-journal`, `/our-story`, and `/visit` to verify live rendered HTML, user-declared canonicals, and schema.
5. Review `docs/SEARCH_CONSOLE_GBP_AUDIT.md` for full GSC triage, Google Business Profile setup, and ethical outreach steps.

## 4. Publishing Geo Editorial Guides (`CAFE_DISCOVERY_GUIDE` Mode Only)
All regional city directories in `content/seo-guides/guides.json` are set to `"status": "draft"` and `"indexable": false` by default so thin or unverified city directories never dilute Rewari local authority. Publish a guide ONLY if:
- `NEXT_PUBLIC_SEO_MODE=CAFE_DISCOVERY_GUIDE` (or `NEXT_PUBLIC_ENABLE_CAFE_GUIDES=true`) is explicitly enabled, AND
- At least 3 independently operated cafés in that city have first-hand verified complete street addresses, verified opening hours, direct official URLs, and genuine/licensed photography.
- Incomplete drafts automatically remain `noindex` and excluded from `sitemap.xml`.
