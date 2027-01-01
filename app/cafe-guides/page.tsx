import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/business-config";
import { buildPageMetadata } from "@/lib/seo";
import { getPublishedIndexableGuides } from "@/lib/seo-content-cms";
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  serializeJsonLd,
} from "@/lib/schema";
import { EditorialLinkButton } from "@/components/ui/EditorialButton";

const publishedGuides = getPublishedIndexableGuides();
const indexHub = publishedGuides.length > 0;

export const metadata: Metadata = buildPageMetadata({
  title: "Haryana Café Guides (Drafts) — Editorial Archive",
  description:
    "Editorial regional café guide archive paused in draft mode pending direct venue verification. EMBER & ORCHID operates as a single-location café in Rewari, Haryana.",
  path: "/cafe-guides",
  noIndex: !indexHub,
});

export default function CafeGuidesHubPage() {
  const haryanaGuides = publishedGuides.filter(
    (g) => g.regionScope === "haryana"
  );
  const indiaGuides = publishedGuides.filter(
    (g) => g.regionScope === "india"
  );

  const collectionJsonLd = serializeJsonLd(
    buildCollectionPageSchema({
      name: `${SITE_CONFIG.brandName} Café Guides — Haryana`,
      description:
        "Independently researched Haryana café discovery directory separated cleanly from EMBER & ORCHID's Rewari location.",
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
              {indexHub
                ? "Regional Coffee Discovery"
                : "Editorial Archive · Drafts (Noindex)"}
            </p>
            <h1
              style={{ fontSize: "var(--type-display)" }}
              className="mt-3 font-display-serif font-light leading-tight"
            >
              Regional{" "}
              <em className="italic font-normal">Café Guides Archive.</em>
            </h1>
          </div>
          <p className="text-sm leading-relaxed text-espresso/78 lg:col-span-4">
            EMBER &amp; ORCHID focuses locally on our Rewari, Haryana café and
            original Coffee Journal education. City guides remain unpublished
            drafts unless backed by first-hand verified venue details.
          </p>
        </header>

        {/* Regional Hub Banner */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between border border-espresso/16 bg-cream-muted/45 p-8">
            <div>
              <p className="editorial-label text-caramel-dark">
                Editorial Quality Control · {haryanaGuides.length} Published
              </p>
              <h2 className="mt-3 font-display-serif text-4xl font-light">
                Haryana City Guides in Review
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-espresso/78">
                {haryanaGuides.length > 0
                  ? "Browse independently verified Haryana city directories below."
                  : "All regional city guides are intentionally set to draft and marked noindex to avoid thin or unverified listings while we focus on our Rewari café and coffee education guides."}
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-4">
              <EditorialLinkButton href="/coffee-journal" variant="outline-light" withArrow>
                Read Coffee Journal
              </EditorialLinkButton>
            </div>
          </div>

          <div className="flex flex-col justify-between border border-espresso/14 bg-espresso p-8 text-cream">
            <div>
              <p className="editorial-label text-caramel">
                Primary Café Location
              </p>
              <h2 className="mt-3 font-display-serif text-4xl font-light">
                EMBER &amp; ORCHID — Rewari
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-cream/80">
                Looking for specialty coffee, morning breakfast pastries, or
                evening desserts in Rewari, Haryana? Visit our Model Town area
                listing for menu highlights and enquiries.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-4">
              <EditorialLinkButton href="/visit" variant="primary-dark" withArrow>
                Visit Rewari Café
              </EditorialLinkButton>
              <EditorialLinkButton href="/menu" variant="outline-dark">
                View Menu
              </EditorialLinkButton>
            </div>
          </div>
        </div>

        {publishedGuides.length > 0 ? (
          <section className="mt-16 border-t border-espresso/14 pt-12">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <h2 className="font-display-serif text-3xl font-light">
                Published City &amp; Corridor Guides ({publishedGuides.length})
              </h2>
              {indiaGuides.length === 0 ? (
                <p className="text-xs text-taupe-dark">
                  National destination guides publish only once local venues are verified.
                </p>
              ) : null}
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {publishedGuides.map((guide) => (
                <Link
                  key={guide.id}
                  href={guide.urlPath}
                  className="group flex flex-col justify-between border border-espresso/14 p-6 transition-colors hover:border-espresso"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="editorial-label text-caramel-dark">
                        {guide.city === "Multiple"
                          ? "State Overview"
                          : `${guide.city}, ${guide.state}`}
                      </span>
                      <span className="text-[11px] text-taupe-dark">
                        {guide.verifiedCafes.length} venues
                      </span>
                    </div>
                    <h3 className="mt-3 font-display-serif text-2xl leading-snug text-espresso group-hover:text-caramel-dark">
                      {guide.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-espresso/75">
                      {guide.editorialSummary}
                    </p>
                  </div>
                  <p className="mt-6 flex items-center justify-between border-t border-espresso/10 pt-3 text-[11px] uppercase tracking-[0.18em] text-espresso">
                    <span>Read local guide</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
