import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import {
  getAllRegions,
  getGuideForDistrict,
  getGuidesByRegion,
  isGuideIndexable,
} from "@/lib/seo-content-cms";
import { HARYANA_DISTRICTS, HARYANA_SOURCE_NOTE } from "@/lib/geo-seo-data";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  serializeJsonLd,
} from "@/lib/schema";

interface RegionPageProps {
  params: Promise<{ region: string }>;
}

export async function generateStaticParams() {
  return getAllRegions().map((region) => ({ region }));
}

function formatRegionName(slug: string): string {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export async function generateMetadata({
  params,
}: RegionPageProps): Promise<Metadata> {
  const { region } = await params;
  const normalized = region.toLowerCase();
  const guides = getGuidesByRegion(normalized).filter(isGuideIndexable);
  const label = formatRegionName(normalized);

  // Avoid cannibalization: only index multi-guide regional hubs (/haryana, /india when populated).
  // Single-city wrappers (/sonipat, /rohtak) stay noindex so the canonical detail guide owns ranking.
  const isMultiGuideHub =
    (normalized === "haryana" || normalized === "india") && guides.length > 0;

  return buildPageMetadata({
    title:
      normalized === "haryana" && isMultiGuideHub
        ? "Haryana Café Guides — District Coffee Directory"
        : `${label} Café Guide (Draft)`,
    description:
      normalized === "haryana" && isMultiGuideHub
        ? "Editorial café directory across Haryana districts with verified addresses and local details."
        : `Editorial café guide archive for ${label}, currently paused in draft mode pending direct venue verification.`,
    path: `/cafe-guides/${normalized}`,
    noIndex: !isMultiGuideHub,
  });
}

export default async function CafeGuideRegionPage({ params }: RegionPageProps) {
  const { region } = await params;
  const normalized = region.toLowerCase();
  const validRegions = getAllRegions();
  if (!validRegions.includes(normalized)) {
    notFound();
  }

  const label = formatRegionName(normalized);
  const publishedGuides = getGuidesByRegion(normalized).filter(isGuideIndexable);
  const isHaryana = normalized === "haryana";

  const collectionJsonLd = serializeJsonLd(
    buildCollectionPageSchema({
      name: `${label} Café Guide`,
      description: `Editorial café discovery hub for ${label}.`,
      path: `/cafe-guides/${normalized}`,
    })
  );
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Café Guides", path: "/cafe-guides" },
      { name: label, path: `/cafe-guides/${normalized}` },
    ])
  );

  return (
    <div className="bg-cream pt-28 pb-24 text-espresso md:pt-36 md:pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: collectionJsonLd }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-taupe-dark"
        >
          <Link href="/" className="hover:text-espresso">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/cafe-guides" className="hover:text-espresso">
            Café Guides
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span aria-current="page" className="text-espresso">
            {label}
          </span>
        </nav>

        <header className="mt-8 border-b border-espresso/14 pb-10">
          <p className="editorial-label text-caramel-dark">
            Regional Discovery Hub
          </p>
          <h1
            style={{ fontSize: "var(--type-display)" }}
            className="mt-3 font-display-serif font-light leading-tight"
          >
            {label} <em className="italic font-normal">Café Guide.</em>
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-espresso/78">
            {isHaryana && publishedGuides.length > 0
              ? "City and district coffee guides across Haryana—featuring independently operated cafés with verified local addresses, neighbourhoods, and travel corridor tips. Visiting Rewari? Stop by our own café."
              : `Regional guides for ${label} are held in draft (noindex) until independent venues are first-hand verified. Looking for our café in Rewari? Visit our local menu and visit page.`}
          </p>
        </header>

        {publishedGuides.length === 0 ? (
          <div className="mt-12 max-w-2xl border border-espresso/14 bg-cream-muted/45 p-8">
            <h2 className="font-display-serif text-3xl font-light text-espresso">
              Regional guides paused in draft
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-espresso/78">
              Destination guides for {label} remain marked <code>noindex</code>{" "}
              and excluded from the sitemap until complete street addresses,
              verified hours, and original photography are confirmed.
            </p>
            <div className="mt-6 flex flex-wrap gap-5">
              <Link
                href="/visit"
                className="editorial-link text-xs uppercase tracking-[0.18em] text-caramel-dark hover:text-espresso"
              >
                Visit EMBER &amp; ORCHID in Rewari
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/coffee-journal"
                className="editorial-link text-xs uppercase tracking-[0.18em] text-espresso hover:text-caramel-dark"
              >
                Explore Coffee Journal
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {publishedGuides.map((guide) => (
              <Link
                key={guide.id}
                href={guide.urlPath}
                className="group flex flex-col justify-between border border-espresso/14 p-6 transition-colors hover:border-espresso"
              >
                <div>
                  <p className="editorial-label text-caramel-dark">
                    {guide.city === "Multiple"
                      ? "Statewide Overview"
                      : `${guide.city} District`} ·{" "}
                    {guide.verifiedCafes.length} cafés
                  </p>
                  <h2 className="mt-3 font-display-serif text-2xl leading-snug text-espresso group-hover:text-caramel-dark">
                    {guide.title}
                  </h2>
                  <p className="mt-2.5 text-xs leading-relaxed text-espresso/75">
                    {guide.editorialSummary}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-espresso group-hover:text-caramel-dark">
                  Read {guide.city === "Multiple" ? "Haryana" : guide.city} guide{" "}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        )}

        {isHaryana && publishedGuides.length > 0 ? (
          <section className="mt-20 border-t border-espresso/14 pt-12">
            <p className="editorial-label text-caramel-dark">
              District-by-District Overview
            </p>
            <h2 className="mt-2 font-display-serif text-3xl font-light">
              Haryana&apos;s 23 Official Districts
            </h2>
            <p className="mt-3 max-w-3xl text-xs leading-relaxed text-taupe-dark">
              {HARYANA_SOURCE_NOTE}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {HARYANA_DISTRICTS.map((d) => {
                const guide = getGuideForDistrict(d.name);
                const isHomeDistrict = d.name === "Rewari";
                const cardInner = (
                  <>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display-serif text-xl text-espresso">
                        {d.name}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.14em] text-caramel-dark">
                        {guide
                          ? "Guide Live"
                          : isHomeDistrict
                            ? "Home Café"
                            : d.priorityTier}
                      </span>
                    </div>
                    <p className="mt-1 text-espresso/72">
                      {d.majorTowns.slice(0, 3).join(", ")}
                    </p>
                    <p className="mt-1.5 text-[11px] text-taupe-dark">
                      {d.commercialAreas.slice(0, 2).join(" · ")}
                    </p>
                    {d.isNewDistrict ? (
                      <p className="mt-1.5 font-medium text-[10px] text-sage-dark">
                        23rd District (Dec 2025)
                      </p>
                    ) : null}
                  </>
                );

                if (guide) {
                  return (
                    <Link
                      key={d.name}
                      href={guide.urlPath}
                      className="group border border-espresso/18 bg-cream-muted/55 p-4 text-xs transition-colors hover:border-espresso"
                    >
                      {cardInner}
                    </Link>
                  );
                }

                if (isHomeDistrict) {
                  return (
                    <Link
                      key={d.name}
                      href="/visit"
                      className="group border border-caramel-dark/35 bg-cream-muted/65 p-4 text-xs transition-colors hover:border-espresso"
                    >
                      {cardInner}
                    </Link>
                  );
                }

                return (
                  <div
                    key={d.name}
                    className="border border-espresso/12 bg-cream-muted/25 p-4 text-xs"
                  >
                    {cardInner}
                  </div>
                );
              })}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
