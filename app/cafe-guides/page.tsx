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
  title: "Haryana Café Guides — Local Coffee Discovery",
  description:
    "Explore independently researched café guides across Haryana—covering Gurugram, Faridabad, Sonipat, Rohtak, Karnal, Panchkula, Kurukshetra, Hisar, and Ambala.",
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
              Regional Coffee Discovery
            </p>
            <h1
              style={{ fontSize: "var(--type-display)" }}
              className="mt-3 font-display-serif font-light leading-tight"
            >
              Haryana &amp; Regional{" "}
              <em className="italic font-normal">Café Guides.</em>
            </h1>
          </div>
          <p className="text-sm leading-relaxed text-espresso/78 lg:col-span-4">
            Independently researched city café guides with verified street and
            market addresses. Third-party cafés featured inside guides are
            independently operated and separate from EMBER &amp; ORCHID in
            Rewari.
          </p>
        </header>

        {/* Regional Hub Banner */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Link
            href="/cafe-guides/haryana"
            className="group flex flex-col justify-between border border-espresso/16 bg-cream-muted/45 p-8 transition-colors hover:border-espresso"
          >
            <div>
              <p className="editorial-label text-caramel-dark">
                State Hub · {haryanaGuides.length} Published Guides
              </p>
              <h2 className="mt-3 font-display-serif text-4xl font-light">
                Haryana Café Guide Directory
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-espresso/78">
                District-by-district coffee discovery across Gurugram,
                Faridabad, Sonipat, Rohtak, Karnal, Panchkula, Kurukshetra,
                Hisar, and Ambala—plus all 23 official districts.
              </p>
            </div>
            <span className="mt-7 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-espresso group-hover:text-caramel-dark">
              Explore Haryana directory <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          <div className="flex flex-col justify-between border border-espresso/14 bg-espresso p-8 text-cream">
            <div>
              <p className="editorial-label text-caramel">
                Our Physical Café
              </p>
              <h2 className="mt-3 font-display-serif text-4xl font-light">
                EMBER &amp; ORCHID — Rewari
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-cream/80">
                Looking for our own café in Southern Haryana? Visit us in Model
                Town, Rewari for single-origin espresso, ceremonial matcha,
                croissants, and seasonal plates.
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

        {/* Published Haryana Guides */}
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
      </div>
    </div>
  );
}
