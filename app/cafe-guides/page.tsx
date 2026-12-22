import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Info } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { SEO_MODE, SEO_MODE_META } from "@/lib/seo-config";
import {
  getAllGuides,
  getPublishedIndexableGuides,
} from "@/lib/seo-content-cms";
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  serializeJsonLd,
} from "@/lib/schema";

const publishedCount = getPublishedIndexableGuides().length;
const indexHub = SEO_MODE === "CAFE_DISCOVERY_GUIDE" && publishedCount > 0;

export const metadata: Metadata = buildPageMetadata({
  title: "Café Guides — Haryana & India Editorial Discovery",
  description:
    "Curated editorial café guides across Haryana and major Indian destinations. Clearly separated from EMBER & ORCHID's own physical location.",
  path: "/cafe-guides",
  noIndex: !indexHub,
});

export default function CafeGuidesHubPage() {
  const allGuides = getAllGuides();
  const haryanaGuides = allGuides.filter((g) => g.regionScope === "haryana");
  const indiaGuides = allGuides.filter((g) => g.regionScope === "india");

  const collectionJsonLd = serializeJsonLd(
    buildCollectionPageSchema({
      name: "Café Guides — Haryana & India",
      description:
        "Independent editorial café discovery hub separated cleanly from EMBER & ORCHID physical branches.",
      path: "/cafe-guides",
    })
  );
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Café Guides", path: "/cafe-guides" },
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
          <span aria-current="page" className="text-espresso">
            Café Guides
          </span>
        </nav>

        <header className="mt-8 grid gap-8 border-b border-espresso/14 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="editorial-label text-caramel-dark">
              Editorial Discovery · {SEO_MODE_META[SEO_MODE].label}
            </p>
            <h1
              style={{ fontSize: "var(--type-display)" }}
              className="mt-3 font-display-serif font-light leading-tight"
            >
              Café <em className="italic font-normal">Guides.</em>
            </h1>
          </div>
          <p className="text-sm leading-relaxed text-espresso/76 lg:col-span-4">
            Independently researched city and destination guides. Third-party
            cafés featured inside guides are never represented as EMBER & ORCHID
            branches.
          </p>
        </header>

        {!indexHub ? (
          <div className="mt-8 flex items-start gap-3 border border-espresso/16 bg-cream-muted/60 px-5 py-4 text-xs text-espresso/82">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-caramel-dark" />
            <p>
              <strong>Indexing Guardrail Active (noindex):</strong> This hub is
              excluded from Google search and <code>sitemap.xml</code> while{" "}
              <code>SEO_MODE={SEO_MODE}</code> or while guides remain in{" "}
              <code>draft</code> without verified café listings. Edit{" "}
              <code>content/seo-guides/guides.json</code> and set{" "}
              <code>NEXT_PUBLIC_SEO_MODE=CAFE_DISCOVERY_GUIDE</code> once ready.
            </p>
          </div>
        ) : null}

        {/* Regional Hub Links */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Link
            href="/cafe-guides/haryana"
            className="group flex flex-col justify-between border border-espresso/16 bg-cream-muted/35 p-8 transition-colors hover:border-espresso"
          >
            <div>
              <p className="editorial-label text-caramel-dark">State Hub</p>
              <h2 className="mt-3 font-display-serif text-4xl font-light">
                Haryana Café Guide
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-espresso/75">
                Editorial planning across Haryana&apos;s 23 official districts
                (including Hansi, notified December 2025) — {haryanaGuides.length}{" "}
                blueprint{haryanaGuides.length === 1 ? "" : "s"} queued.
              </p>
            </div>
            <span className="mt-7 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-espresso group-hover:text-caramel-dark">
              Open Haryana hub <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          <Link
            href="/cafe-guides/india"
            className="group flex flex-col justify-between border border-espresso/16 bg-cream-muted/35 p-8 transition-colors hover:border-espresso"
          >
            <div>
              <p className="editorial-label text-caramel-dark">National Hub</p>
              <h2 className="mt-3 font-display-serif text-4xl font-light">
                India Travel Café Guides
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-espresso/75">
                Destination café guides for Jaipur, Goa, Manali, Rishikesh,
                Pondicherry, Delhi, and more — {indiaGuides.length} blueprint
                {indiaGuides.length === 1 ? "" : "s"} queued.
              </p>
            </div>
            <span className="mt-7 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-espresso group-hover:text-caramel-dark">
              Open India hub <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>

        {/* All Blueprints / Published Entries */}
        <div className="mt-16 border-t border-espresso/14 pt-12">
          <h2 className="font-display-serif text-3xl font-light">
            Guides in CMS ({allGuides.length})
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {allGuides.map((guide) => (
              <Link
                key={guide.id}
                href={guide.urlPath}
                className="group flex flex-col justify-between border border-espresso/14 p-6 transition-colors hover:border-espresso"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="editorial-label text-caramel-dark">
                      {guide.city}, {guide.state}
                    </span>
                    <span className="border border-espresso/18 px-2 py-0.5 font-sans text-[10px] uppercase tracking-[0.14em] text-taupe-dark">
                      {guide.status}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display-serif text-2xl leading-snug text-espresso">
                    {guide.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-espresso/72">
                    {guide.editorialSummary}
                  </p>
                </div>
                <p className="mt-6 flex items-center justify-between border-t border-espresso/10 pt-3 text-[11px] text-taupe-dark">
                  <span>
                    {guide.verifiedCafes.length} verified café
                    {guide.verifiedCafes.length === 1 ? "" : "s"}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-espresso transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
