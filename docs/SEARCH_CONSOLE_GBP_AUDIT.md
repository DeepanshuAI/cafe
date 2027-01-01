# Google Search Console, Google Business Profile & Authority Audit Guide

> **Note on data integrity**: No Google Search Console API credentials, exported CSVs, or Google Business Profile metrics are connected in this repository. Never fabricate impressions, clicks, rankings, or reviews. Use the workflows below with real property data.

---

## 1. Google Search Console (GSC) Diagnostic Checklist

### How to Export & Supply Data for Review
1. Open **Google Search Console** for your verified domain property (`sc-domain:yourdomain.com` preferred over URL-prefix).
2. Navigate to **Performance → Search results** and export (CSV/Google Sheets):
   - Date comparisons: **Last 28 days vs. Previous 28 days** and **Last 3 months vs. Previous 3 months**.
   - Tabs: **Queries**, **Pages**, **Countries**, **Devices**, **Search appearance**.
3. Navigate to **Indexing → Pages** and export all **"Not indexed"** reason rows (with sample URLs).
4. Run **URL Inspection → Test Live URL** on `/`, `/menu`, `/coffee-journal`, `/our-story`, and `/visit`.

### Inspection Checklist
- **Performance Report**
  - [ ] Total impressions, total clicks, average CTR, and average position recorded across 28d and 3m windows.
  - [ ] Branded vs. non-branded query split separated (brand name queries vs. local/product/informational queries).
  - [ ] Country distribution confirms primary visibility in `India` (and check whether irrelevant regions attract impressions).
  - [ ] Device split (Mobile vs. Desktop) checked for CTR and position gaps.
- **Indexing Report**
  - [ ] Count of **Indexed** pages matches expected sitemap pages (`/`, `/menu`, `/coffee-journal`, 4 journal articles, `/our-story`, `/visit`).
  - [ ] Inspect **Discovered – currently not indexed** and **Crawled – currently not indexed** for thin content, placeholder strings, or weak internal links.
  - [ ] Inspect **Duplicate without user-selected canonical** / **Alternate page with proper canonical tag** (verify `?category=` URLs on `/menu` consolidate to `/menu` and preview `.vercel.app` domains are not competing with the custom domain).
  - [ ] Confirm `/locations`, `/cafe-guides`, and `/seo-strategy` appear under **Excluded by 'noindex' tag** only when intentionally gated (never treat intentional `noindex` exclusions as errors).
  - [ ] Check for **Soft 404**, **Server error (5xx)**, or unexpected **Redirect** chains.
- **URL Inspection (Live Test)**
  - [ ] User-declared canonical === Google-selected canonical === live production `https://` origin (`https://cafe-green-seven.vercel.app` or your connected custom domain).
  - [ ] Rendered HTML screenshot and HTML source show full menu items and page copy (not loading spinners or hidden text).

### Diagnostic Decision Logic
| Observed GSC Symptom | Primary Investigation Path |
| --- | --- |
| **Page not indexed** | Check `robots.txt`, meta `robots` tag, canonical pointing to `.example`/wrong domain, HTTP status, thin/placeholder text, and internal links from homepage/nav. |
| **Indexed, ~0 impressions** | Check whether city/state/product terms appear in title, H1, body, and LocalBusiness schema; verify real local search demand and competition; verify GBP & local citations. |
| **Impressions exist, low CTR** | Compare queries at similar positions (e.g., Pos 1–3 vs 4–10). Align `<title>` & `<h1>` with intent (avoid deceptive clickbait); verify Google isn't rewriting titles due to keyword stuffing or placeholder text. |
| **Irrelevant city/country impressions** | Check `og:locale` (`en_IN`), `lang="en-IN"`, verified `PostalAddress` in Haryana, India, and remove foreign currency (`$`) or generic non-local boilerplate. |

---

## 2. Google Business Profile (GBP) Optimization Checklist

Complete ONLY once the physical café location, address, signage, and phone number are real and verifiable:

- [ ] **Eligibility & Single Profile Rule**: Claim/verify **one** profile for the real physical café address. Never create virtual profiles or duplicate profiles for other Haryana towns.
- [ ] **Business Name**: Use exact real-world storefront name (`EMBER & ORCHID`). Do not stuff city names or keywords into the GBP title unless part of your legal/signage name.
- [ ] **Primary & Secondary Categories**: Set Primary Category to `Cafe` or `Coffee shop`; add relevant secondary categories only if genuinely offered (e.g., `Espresso bar`, `Bakery`, `Breakfast restaurant`).
- [ ] **NAP Consistency**: Match exact street address, phone number (`+91-...`), website URL, and opening hours character-for-character with `lib/business-config.ts`.
- [ ] **Menu Link**: Point the GBP Menu URL directly to `https://<your-domain>/menu`.
- [ ] **Description**: Clear 2–3 sentence summary of coffee, matcha, pastries, seating atmosphere, and neighbourhood—no promotional CAPS or URL spam.
- [ ] **Authentic Photography**: Upload real exterior storefront signage, interior seating, espresso bar, pour-overs, pastries, and plates (replace concept imagery on the site with matching real photos).
- [ ] **Attributes**: Verify dine-in, takeaway, outdoor seating, Wi-Fi, vegetarian options, wheelchair access, and parking accurately.

### Ethical Customer Review Acquisition & Management
- [ ] Display a subtle table card or receipt QR code linking to your real Google review link.
- [ ] Ask happy dine-in guests naturally after genuine hospitality interactions.
- [ ] Reply promptly, warmly, and specifically to both positive and constructive reviews.
- **Strictly prohibited**: Never purchase reviews, create fake accounts, offer discounts/free items solely for 5-star ratings, gate negative feedback, or fabricate testimonials.

---

## 3. Local Authority & Digital PR Outreach Strategy (Haryana & India)

Prioritize authentic editorial visibility over artificial link building:

| Outreach Target Type | Relevance & Editorial Value | Collaboration Approach | Avoid |
| --- | --- | --- | --- |
| **Local Haryana Food Creators & Photographers** | Visual discovery on Instagram/YouTube driving branded local search & map visits | Invite for authentic tasting/coffee brewing walk-throughs; share high-res genuine interior & plating photography | Paid fake reviews or scripted claims |
| **NCR / Haryana Lifestyle & City Guides** (e.g., local city portals, weekend travel blogs) | Contextual editorial inclusion in genuine "Cafés in [City]" or "Weekend Stops" roundups | Pitch unique story angles (single-origin pour-overs, calm workspace acoustics, pastry craft) with verified hours & location | Mass guest-post networks or link exchanges |
| **Local Food & Design Publications / Chambers** | Brand credibility and regional brand mentions | Share launch announcement, architectural interior story, or community coffee tasting workshops | Automated directory blasts or PBNs |
| **Nearby Cultural / Community Collaborations** | Foot traffic + local community citations | Host small-group cupping sessions, book clubs, or ceramicist pop-ups linked on partner event pages | Irrelevant out-of-state directories |
| **Verified Indian Dining & Discovery Platforms** (Zomato, Swiggy Dineout, EazyDiner, Justdial where verified) | High-intent transactional local discovery & consistent NAP citations | Claim official listings with matching address, hours, real photos, and website URL | Duplicate or conflicting NAP entries |

---

## 4. Monthly SEO & Conversion Reporting Framework

Review monthly using **measured data only** (distinguishing live metrics from pending integrations):

| Metric Category | Metric | Source |
| --- | --- | --- |
| **Search Performance** | Organic impressions, clicks, average CTR, average position | Google Search Console |
| **Query & Page Growth** | Non-branded query impressions; top pages (`/`, `/menu`, `/coffee-journal/*`, `/visit`) | Google Search Console |
| **Index Health** | Indexed count vs. sitemap count; crawl/canonical errors | GSC Pages Report |
| **Device & Geo** | India impressions, Haryana-relevant query share, mobile vs. desktop CTR | GSC Countries & Devices |
| **Local Visibility** | Profile views, direction requests, website visits, phone calls, review count & rating | Google Business Profile |
| **Website Engagement & Conversions** | Organic sessions, `menu_category_select`, `directions_click`, `phone_click`, `email_click`, `enquiry_submit` | GA4 (`NEXT_PUBLIC_GA4_ID`) & `/api/enquiry` webhook |
