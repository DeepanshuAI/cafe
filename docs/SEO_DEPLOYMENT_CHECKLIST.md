# EMBER & ORCHID — Geo-SEO Deployment Checklist

## 1. Environment Variables (Hosting Dashboard)
Set these variables before requesting indexing:
- `NEXT_PUBLIC_SITE_URL`: Live canonical origin (no trailing slash), e.g. `https://yourdomain.com`.
- `NEXT_PUBLIC_SEO_MODE`:
  - `SINGLE_LOCATION_CAFE` *(default)* — focuses strictly on one real physical café address.
  - `MULTI_LOCATION_CAFE` — activates `/locations/[slug]` ONLY for verified branches added to `VERIFIED_LOCATIONS` in `lib/seo-config.ts`.
  - `CAFE_DISCOVERY_GUIDE` — activates `/cafe-guides/` indexing ONLY for entries in `content/seo-guides/guides.json` where `status === "published"`, `indexable === true`, and `verifiedCafes.length > 0`.
- `NEXT_PUBLIC_BING_SITE_VERIFICATION` *(optional)* — populates `<meta name="msvalidate.01" ...>` automatically for Bing Webmaster Tools.
- `NEXT_PUBLIC_GA4_ID` *(optional)* — only set once a real analytics property exists.
- `ENQUIRY_WEBHOOK_URL` *(server-side)* — routes `/api/enquiry` requests to your real inbox/CRM.

## 2. Replace Placeholder Business Facts
Edit `lib/business-config.ts`:
- Verified street address, neighbourhood, city, postal code, country code (`verified: true`)
- Verified WGS84 latitude/longitude (`verified: true`)
- Real phone (`phoneE164`, `phoneDisplay`) and email (`verified: true`)
- Real Google Maps URL & embed URL
- Real opening hours schedule + IANA timezone (`hours.verified = true`)
- Real Instagram URL (if active) and `priceRange`
- Real customer reviews with permission in `REVIEWS_CONFIG`

Edit `lib/seo-config.ts` → `SINGLE_LOCATION_LOCAL_SEO`:
- Set `verified: true`, `targetDistrict`, `targetState`, `nearbyAreas`, and `nearbyLandmarks` once your real café address is confirmed.

## 3. Google Search Console
1. Confirm `https://<your-domain>/googlec5446dfb6f035a7e.html` returns HTTP `200` with text `google-site-verification: googlec5446dfb6f035a7e.html`.
2. Click **Verify** in Google Search Console.
3. Submit sitemap: `https://<your-domain>/sitemap.xml`.
4. Run **URL Inspection** on `/`, `/menu`, `/our-story`, and `/visit` to confirm live rendered HTML, canonicals, and schema.
5. Monitor **Pages → Indexing** weekly (do not assume URLs in the sitemap are automatically indexed).

## 4. Bing Webmaster Tools
1. Either import the verified property directly from Google Search Console, **or** set `NEXT_PUBLIC_BING_SITE_VERIFICATION` to your Bing meta token, redeploy, and verify.
2. Submit `https://<your-domain>/sitemap.xml`.

## 5. Google Business Profile (Physical Café Only)
- Create/verify a Google Business Profile ONLY for your real physical address(es).
- Match Name, Address, Phone (NAP), hours, and menu link verbatim with `lib/business-config.ts`.
- Never create virtual offices or fake branch listings for cities where no physical café exists.

## 6. Publishing Editorial Guides (Mode 3 Only)
Edit `content/seo-guides/guides.json` without modifying application code:
- Confirm every café listed is real, independently operating, and clearly distinguished from EMBER & ORCHID.
- Supply verified addresses, opening hours, external websites/Maps links, original or licensed photos, methodology, sources, and `lastUpdated`.
- Flip `status` to `"published"` and `indexable` to `true` only once the guide provides genuine, distinct value.
- Incomplete/draft guides stay automatically `noindex` and excluded from `sitemap.xml`.

## 7. Monthly Monitoring Cadence
Track real measured data only (never fabricate projections as actuals):
- **Weekly (GSC)**: impressions, clicks, CTR, average position, indexing errors, `/api/enquiry` conversions.
- **Monthly (GSC + GBP + Analytics)**: non-branded queries, city/district visibility, menu page organic visits, directions & telephone clicks, referring domains.
