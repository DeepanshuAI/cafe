import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SCRIPT_DIR, "..");
const APP_BUILD_DIR = path.join(ROOT, ".next", "server", "app");
const PUBLIC_DIR = path.join(ROOT, "public");
const GUIDES_PATH = path.join(ROOT, "content", "seo-guides", "guides.json");

const INDEXABLE_ROUTES = [
  "/",
  "/menu",
  "/coffee-journal",
  "/coffee-journal/cappuccino-vs-latte-vs-flat-white",
  "/coffee-journal/what-is-cold-brew-coffee",
  "/coffee-journal/how-to-choose-coffee-beans-and-brewing-methods",
  "/coffee-journal/coffee-matcha-and-dessert-pairings",
  "/our-story",
  "/visit",
  "/privacy",
];

const NOINDEX_ROUTES = [
  "/cafe-guides",
  "/cafe-guides/haryana",
  "/cafe-guides/gurugram/best-breakfast-cafes",
  "/locations",
  "/seo-strategy",
];

let failures = 0;
let passedChecks = 0;

function assert(condition, message) {
  if (!condition) {
    console.error(`FAIL: ${message}`);
    failures += 1;
  } else {
    passedChecks += 1;
  }
}

function getArgUrl() {
  const arg = process.argv.find((a) => a.startsWith("--url="));
  if (arg) return arg.slice("--url=".length).replace(/\/+$/, "");
  if (process.env.SEO_VERIFY_URL) {
    return process.env.SEO_VERIFY_URL.replace(/\/+$/, "");
  }
  return null;
}

function routeToBuildFile(route, ext = ".html") {
  if (route === "/") return path.join(APP_BUILD_DIR, `index${ext}`);
  return path.join(APP_BUILD_DIR, `${route.replace(/^\//, "")}${ext}`);
}

async function fetchText(baseUrl, route) {
  const res = await fetch(`${baseUrl}${route}`, { redirect: "manual" });
  const body = await res.text();
  return { status: res.status, headers: res.headers, body };
}

function readBuildText(route, ext = ".html") {
  const filePath = routeToBuildFile(route, ext);
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, "utf8");
}

function extractTag(html, regex) {
  const m = html.match(regex);
  return m ? m[1] : null;
}

function extractJsonLdBlocks(html) {
  const blocks = [];
  const regex = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = regex.exec(html)) !== null) {
    blocks.push(JSON.parse(match[1]));
  }
  return blocks;
}

function extractInternalLinks(html) {
  const hrefs = [];
  const regex = /<a\b[^>]*\bhref=["']([^"']+)["'][^>]*>/gi;
  let match;
  while ((match = regex.exec(html)) !== null) {
    const href = match[1];
    if (href.startsWith("/") && !href.startsWith("//")) {
      hrefs.push(href.split("#")[0].split("?")[0] || "/");
    }
  }
  return Array.from(new Set(hrefs));
}

function extractHeadings(html) {
  const levels = [];
  const regex = /<h([1-6])\b/gi;
  let match;
  while ((match = regex.exec(html)) !== null) {
    levels.push(Number(match[1]));
  }
  return levels;
}

function extractImageChecks(html) {
  const imgs = [];
  const regex = /<img\b([^>]*)>/gi;
  let match;
  while ((match = regex.exec(html)) !== null) {
    const attrs = match[1];
    const hasAlt = /\balt=["'][^"']*["']/i.test(attrs);
    const srcMatch = attrs.match(/\bsrc=["']([^"']+)["']/i);
    imgs.push({ hasAlt, src: srcMatch ? srcMatch[1] : null });
  }
  return imgs;
}

async function main() {
  const baseUrl = getArgUrl();

  // 1. Validate source content rules (`guides.json` + no leftover fabricated details)
  assert(fs.existsSync(GUIDES_PATH), "content/seo-guides/guides.json exists");
  const guides = JSON.parse(fs.readFileSync(GUIDES_PATH, "utf8"));
  assert(Array.isArray(guides), "guides.json contains an array");
  const publishedGuides = guides.filter((g) => g.status === "published" && g.indexable === true);
  assert(
    publishedGuides.length === 0,
    `unverified city guides remain draft/non-indexable (found ${publishedGuides.length} published)`
  );

  // Google Search Console static HTML verification file check
  const gscHtmlPath = path.join(PUBLIC_DIR, "google3f7b76571664309b.html");
  assert(
    fs.existsSync(gscHtmlPath) &&
      fs.readFileSync(gscHtmlPath, "utf8").trim() ===
        "google-site-verification: google3f7b76571664309b.html",
    "public/google3f7b76571664309b.html contains exact Google Search Console verification token"
  );

  // 2. Verify build artifact existence when running offline
  if (!baseUrl) {
    assert(
      fs.existsSync(APP_BUILD_DIR),
      ".next/server/app exists (run `npm run build` before `npm test`)"
    );
  }

  // 3. Validate robots.txt & sitemap.xml
  const robotsTxt = baseUrl
    ? (await fetchText(baseUrl, "/robots.txt")).body
    : readBuildText("/robots.txt", ".body");
  assert(Boolean(robotsTxt), "robots.txt is generated and readable");
  if (robotsTxt) {
    assert(
      robotsTxt.trim() ===
        [
          "User-agent: *",
          "Allow: /",
          "",
          "Sitemap: https://cafe-green-seven.vercel.app/sitemap.xml",
        ].join("\n"),
      "robots.txt matches exact requested User-agent/Allow/Sitemap format"
    );
    assert(
      !/Disallow:\s*\/\s*$/m.test(robotsTxt),
      "robots.txt does not block site-wide crawling"
    );
  }

  const sitemapXml = baseUrl
    ? (await fetchText(baseUrl, "/sitemap.xml")).body
    : readBuildText("/sitemap.xml", ".body");
  assert(Boolean(sitemapXml), "sitemap.xml is generated and readable");
  if (sitemapXml) {
    const locs = Array.from(sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1]);
    assert(
      locs.length === INDEXABLE_ROUTES.length - 1, // /privacy is utility or check exact match below
      `sitemap contains expected core URLs (found ${locs.length})`
    );
    for (const r of INDEXABLE_ROUTES.filter((x) => x !== "/privacy")) {
      const expectedLoc = `https://cafe-green-seven.vercel.app${r === "/" ? "" : r}`;
      assert(locs.includes(expectedLoc), `sitemap includes ${expectedLoc}`);
    }
    for (const ni of NOINDEX_ROUTES) {
      assert(!locs.some((l) => l.includes(ni)), `sitemap excludes noindex route ${ni}`);
    }
  }

  // 4. Inspect indexable HTML pages
  const seenTitles = new Map();
  const seenDescriptions = new Map();

  for (const route of INDEXABLE_ROUTES) {
    let html;
    if (baseUrl) {
      const res = await fetchText(baseUrl, route);
      assert(res.status === 200, `${route} returns HTTP 200 (got ${res.status})`);
      html = res.body;
    } else {
      html = readBuildText(route, ".html");
      assert(Boolean(html), `build HTML exists for ${route}`);
    }
    if (!html) continue;

    // Validate active NAP consistency & zero fake ratings/reviews
    assert(
      !html.includes("AggregateRating"),
      `${route} does not emit unverified AggregateRating schema`
    );

    const title = extractTag(html, /<title>([\s\S]*?)<\/title>/i);
    assert(Boolean(title && title.trim().length > 10), `${route} has unique non-empty <title>`);
    if (title) {
      assert(!seenTitles.has(title), `unique <title> for ${route} (duplicate of ${seenTitles.get(title)})`);
      seenTitles.set(title, route);
    }

    const desc = extractTag(html, /<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i);
    assert(Boolean(desc && desc.trim().length >= 50), `${route} has meaningful meta description`);
    if (desc) {
      assert(!seenDescriptions.has(desc), `unique description for ${route}`);
      seenDescriptions.set(desc, route);
    }

    const canonical = extractTag(html, /<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i);
    const expectedCanonical = `https://cafe-green-seven.vercel.app${route === "/" ? "" : route}`;
    assert(canonical === expectedCanonical, `${route} canonical matches ${expectedCanonical} (got ${canonical})`);

    const robotsMeta = extractTag(html, /<meta[^>]*name=["']robots["'][^>]*content=["']([^"']*)["']/i) ?? "";
    assert(!/noindex/i.test(robotsMeta), `${route} is indexable (robots="${robotsMeta}")`);

    // Valid JSON-LD & zero unverified CafeOrCoffeeShop
    let blocks = [];
    let jsonLdValid = true;
    try {
      blocks = extractJsonLdBlocks(html);
    } catch {
      jsonLdValid = false;
    }
    assert(jsonLdValid && blocks.length >= 2, `${route} contains valid JSON-LD graphs (${blocks.length})`);
    const cafeNode = blocks.find((b) => b["@type"] === "CafeOrCoffeeShop");
    if (route === "/" || route === "/visit") {
      assert(
        Boolean(cafeNode),
        `${route} emits CafeOrCoffeeShop JSON-LD schema`
      );
      if (cafeNode) {
        assert(
          cafeNode.address?.streetAddress === "14 Brass Market Road" &&
            cafeNode.address?.addressLocality === "Rewari" &&
            cafeNode.address?.postalCode === "123401",
          `${route} CafeOrCoffeeShop schema includes verified Model Town Rewari address`
        );
        assert(
          Boolean(cafeNode.telephone) &&
            Boolean(cafeNode.geo?.latitude) &&
            Array.isArray(cafeNode.openingHoursSpecification),
          `${route} CafeOrCoffeeShop schema includes telephone, GeoCoordinates, and openingHoursSpecification`
        );
      }
    } else {
      assert(!cafeNode, `${route} does not duplicate CafeOrCoffeeShop schema`);
    }

    // Heading hierarchy & alt text
    const headings = extractHeadings(html);
    assert(headings.filter((h) => h === 1).length === 1, `${route} has exactly one <h1>`);
    let hasSkippedHeading = false;
    for (let i = 1; i < headings.length; i += 1) {
      if (headings[i] - headings[i - 1] > 1) hasSkippedHeading = true;
    }
    assert(!hasSkippedHeading, `${route} has no skipped heading levels`);

    const imgs = extractImageChecks(html);
    assert(imgs.every((img) => img.hasAlt), `${route} has alt text on all <img> tags`);

    // Check internal links resolve to valid routes or files
    const links = extractInternalLinks(html);
    for (const target of links) {
      const existsInBuild =
        fs.existsSync(routeToBuildFile(target, ".html")) ||
        fs.existsSync(path.join(PUBLIC_DIR, target.replace(/^\//, ""))) ||
        INDEXABLE_ROUTES.includes(target) ||
        NOINDEX_ROUTES.includes(target);
      assert(existsInBuild, `${route} internal link ${target} resolves to a valid route/asset`);
    }
  }

  // 5. Inspect Menu SSR content completeness
  const menuHtml = baseUrl ? (await fetchText(baseUrl, "/menu")).body : readBuildText("/menu", ".html");
  if (menuHtml) {
    for (const marker of [
      "House Double Espresso",
      "₹180",
      "Smoked Cardamom Cortado",
      "₹240",
      "Ceremonial Whisked Matcha",
      "₹320",
      "Toasted Pistachio Twice-Baked Croissant",
      "₹280",
      "70% Espresso Ganache Torte",
      "₹380",
      "Heirloom Tomato &amp; Burrata",
      "₹480",
    ]) {
      assert(menuHtml.includes(marker), `/menu SSR HTML contains menu entry/price "${marker}"`);
    }
    const menuBlocks = extractJsonLdBlocks(menuHtml);
    const menuSchema = menuBlocks.find((b) => b["@type"] === "Menu");
    const firstOffer = menuSchema?.hasMenuSection?.[0]?.hasMenuItem?.[0]?.offers;
    assert(
      firstOffer?.price === 180 && firstOffer?.priceCurrency === "INR",
      `/menu Menu JSON-LD includes INR Offer pricing`
    );
  }

  // 6. Inspect intentional noindex routes
  for (const route of NOINDEX_ROUTES) {
    const html = baseUrl ? (await fetchText(baseUrl, route)).body : readBuildText(route, ".html");
    assert(Boolean(html), `noindex route ${route} renders cleanly`);
    if (html) {
      const robotsMeta = extractTag(html, /<meta[^>]*name=["']robots["'][^>]*content=["']([^"']*)["']/i) ?? "";
      assert(/noindex/i.test(robotsMeta), `${route} includes noindex meta directive (got "${robotsMeta}")`);
    }
  }

  console.log(`\nSEO verification complete: ${passedChecks} passed, ${failures} failed.`);
  if (failures > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
