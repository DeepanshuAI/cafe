import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import {
  getAllRegions,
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
  const guides = getGuidesByRegion(region);
  const label = formatRegionName(region);
  const hasIndexable = guides.some(isGuideIndexable);

  return buildPageMetadata({
    title: `${label} Café Guide`,
    description: `Editorial café guide hub for ${label}. Only verified, published guides with real business details are indexed.`,
    path: `/cafe-guides/${region}`,
    noIndex: !hasIndexable,
  });
}

export default async function CafeGuideRegionPage({ params }: RegionPageProps) {
  const { region } = await params;
  const validRegions = getAllRegions();
  if (!validRegions.includes(region.toLowerCase())) {
    notFound();
  }

  const label = formatRegionName(region);
  const guides = getGuidesByRegion(region);
  const isHaryana = region.toLowerCase() === "haryana";

  const collectionJsonLd = serializeJsonLd(
    buildCollectionPageSchema({
      name: `${label} Café Guide`,
      description: `Editorial café discovery hub for ${label}.`,
      path: `/cafe-guides/${region}`,
    })
  );
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Café Guides", path: "/cafe-guides" },
      { name: label, path: `/cafe-guides/${region}` },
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
          <p className="editorial-label text-caramel-dark">Regional Hub</p>
          <h1
            style={{ fontSize: "var(--type-display)" }}
            className="mt-3 font-display-serif font-light leading-tight"
          >
            {label} <em className="italic font-normal">Café Guide.</em>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-espresso/78">
            Guides remain marked <code>noindex</code> until verified independent
            cafés, accurate hours, external links, and original photography are
            supplied inside <code>content/seo-guides/guides.json</code>.
          </p>
        </header>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide) => (
            <Link
              key={guide.id}
              href={guide.urlPath}
              className="group flex flex-col justify-between border border-espresso/14 p-6 transition-colors hover:border-espresso"
            >
              <div>
                <p className="editorial-label text-caramel-dark">
                  {guide.status} · {guide.targetKeyword}
                </p>
                <h2 className="mt-3 font-display-serif text-2xl leading-snug text-espresso">
                  {guide.title}
                </h2>
                <p className="mt-2.5 text-xs leading-relaxed text-espresso/75">
                  {guide.editorialSummary}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-espresso group-hover:text-caramel-dark">
                Open guide <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>

        {isHaryana ? (
          <section className="mt-20 border-t border-espresso/14 pt-12">
            <p className="editorial-label text-caramel-dark">
              Authoritative District Reference
            </p>
            <h2 className="mt-2 font-display-serif text-3xl font-light">
              Haryana&apos;s 23 Official Districts
            </h2>
            <p className="mt-3 max-w-3xl text-xs leading-relaxed text-taupe-dark">
              {HARYANA_SOURCE_NOTE}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {HARYANA_DISTRICTS.map((d) => (
                <div
                  key={d.name}
                  className="border border-espresso/12 bg-cream-muted/35 p-4 text-xs"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display-serif text-xl text-espresso">
                      {d.name}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-caramel-dark">
                      {d.priorityTier}
                    </span>
                  </div>
                  <p className="mt-1 text-espresso/70">
                    {d.majorTowns.slice(0, 3).join(", ")}
                  </p>
                  {d.isNewDistrict ? (
                    <p className="mt-1.5 text-[10px] text-sage-dark font-medium">
                      Notified Dec 22, 2025
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
