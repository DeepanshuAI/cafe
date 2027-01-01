import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronRight, Info } from "lucide-react";
import {
  getAllGuides,
  getGuide,
  getPublishedIndexableGuides,
  isGuideIndexable,
} from "@/lib/seo-content-cms";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildEditorialGuideSchema,
  serializeJsonLd,
} from "@/lib/schema";
import { EditorialLinkButton } from "@/components/ui/EditorialButton";

interface GuideDetailProps {
  params: Promise<{ region: string; slug: string }>;
}

function formatSourceLabel(rawUrl: string): string {
  try {
    const host = new URL(rawUrl).hostname.replace(/^www\./, "");
    if (host === "haryana.gov.in") return "Government of Haryana Official Portal";
    if (host.endsWith(".gov.in") || host.endsWith(".nic.in")) {
      const district = host.split(".")[0];
      const cap = district.charAt(0).toUpperCase() + district.slice(1);
      return `${cap} District Official Administration Portal`;
    }
    if (host === "bluetokaicoffee.com") return "Blue Tokai Coffee Roasters Official Directory";
    if (host === "thirdwavecoffeeroasters.com") return "Third Wave Coffee Official Store Locator";
    if (host === "firstcoffee.co.in") return "First Coffee Official Website";
    return `Reference Source (${host})`;
  } catch {
    return "Official Reference Source";
  }
}

export async function generateStaticParams() {
  return getAllGuides().map((g) => ({
    region: g.regionSlug,
    slug: g.slug,
  }));
}

export async function generateMetadata({
  params,
}: GuideDetailProps): Promise<Metadata> {
  const { region, slug } = await params;
  const guide = getGuide(region, slug);
  if (!guide) {
    return buildPageMetadata({
      title: "Guide Not Found",
      description: "No café guide exists at this address.",
      path: `/cafe-guides/${region}/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: guide.metaTitle || guide.title,
    description: guide.metaDescription,
    path: guide.urlPath,
    noIndex: !isGuideIndexable(guide),
    type: "article",
    publishedTime: guide.lastUpdated,
    modifiedTime: guide.lastUpdated,
  });
}

export default async function CafeGuideDetailPage({ params }: GuideDetailProps) {
  const { region, slug } = await params;
  const guide = getGuide(region, slug);
  if (!guide) {
    notFound();
  }

  const indexable = isGuideIndexable(guide);
  const siblingGuides = getPublishedIndexableGuides()
    .filter((g) => g.urlPath !== guide.urlPath && g.regionScope === guide.regionScope)
    .slice(0, 6);

  const articleJsonLd = serializeJsonLd(buildEditorialGuideSchema(guide));
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Café Guides", path: "/cafe-guides" },
      ...(guide.regionScope === "haryana" && guide.regionSlug !== "haryana"
        ? [{ name: "Haryana", path: "/cafe-guides/haryana" }]
        : []),
      {
        name: guide.city === "Multiple" ? "Haryana Overview" : guide.city,
        path: guide.urlPath,
      },
    ])
  );

  return (
    <article className="bg-cream pt-28 pb-24 text-espresso md:pt-36 md:pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: articleJsonLd }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />

      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-taupe-dark"
        >
          <Link href="/" className="hover:text-espresso">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/cafe-guides" className="hover:text-espresso">
            Café Guides
          </Link>
          {guide.regionScope === "haryana" && guide.regionSlug !== "haryana" ? (
            <>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <Link href="/cafe-guides/haryana" className="hover:text-espresso">
                Haryana
              </Link>
            </>
          ) : null}
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span aria-current="page" className="text-espresso">
            {guide.city === "Multiple" ? "Haryana" : guide.city}
          </span>
        </nav>

        <header className="mt-8 border-b border-espresso/14 pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="editorial-label text-caramel-dark">
              {guide.city === "Multiple"
                ? "Haryana Regional Guide"
                : `${guide.city}, ${guide.state} · Local Café Guide`}
            </span>
            {!indexable ? (
              <span className="border border-espresso/20 px-2.5 py-0.5 font-sans text-[10px] uppercase tracking-[0.14em] text-taupe-dark">
                Draft · Noindex
              </span>
            ) : null}
          </div>
          <h1
            style={{ fontSize: "var(--type-display)" }}
            className="mt-4 font-display-serif font-light leading-[1.03]"
          >
            {guide.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-espresso/80">
            {guide.editorialSummary}
          </p>
          <p className="mt-4 text-xs text-taupe-dark">
            Independent Editorial Guide · Updated {guide.lastUpdated}
          </p>
        </header>

        {!indexable ? (
          <div className="mt-8 flex items-start gap-3 border border-espresso/16 bg-cream-muted/60 px-5 py-4 text-xs text-espresso/82">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-caramel-dark" />
            <p>
              <strong>Editorial Draft Safeguard:</strong> This destination guide
              is set to <code>draft</code> (<code>noindex</code>) and excluded
              from <code>sitemap.xml</code> while venue verification is incomplete
              and regional guide publishing is disabled.
            </p>
          </div>
        ) : null}

        <div className="mt-10 space-y-10">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display-serif text-3xl font-light text-espresso">
                {section.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-espresso/82">
                {section.body}
              </p>
            </section>
          ))}

          {/* Verified Listings */}
          <section className="border-t border-espresso/14 pt-10">
            <h2 className="font-display-serif text-3xl font-light text-espresso">
              Independent Cafés to Explore ({guide.verifiedCafes.length})
            </h2>
            <p className="mt-2 text-xs text-taupe-dark">
              Every venue listed below is an independently operated business
              separate from EMBER &amp; ORCHID in Rewari.
            </p>

            {guide.verifiedCafes.length === 0 ? (
              <div className="mt-6 border border-dashed border-espresso/25 bg-cream-muted/40 p-7 text-sm text-espresso/75">
                Verified café entries for this destination are pending editorial
                review.
              </div>
            ) : (
              <div className="mt-8 space-y-8">
                {guide.verifiedCafes.map((cafe) => (
                  <div
                    key={cafe.name}
                    className="border-b border-espresso/14 pb-8"
                  >
                    {cafe.image ? (
                      <div className="relative mb-5 aspect-[16/9] w-full overflow-hidden bg-cream-muted">
                        <Image
                          src={cafe.image}
                          alt={cafe.imageAlt || cafe.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 768px"
                          className="object-cover"
                        />
                      </div>
                    ) : null}
                    <h3 className="font-display-serif text-2xl text-espresso">
                      {cafe.name}
                    </h3>
                    <p className="mt-1 text-xs text-caramel-dark">
                      {cafe.neighbourhood}
                      {cafe.openingHours ? ` · ${cafe.openingHours}` : ""}
                      {cafe.priceBand ? ` · ${cafe.priceBand}` : ""}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-espresso/80">
                      {cafe.description}
                    </p>
                    <p className="mt-2 text-xs text-espresso/75">
                      {cafe.address} (Verified: {cafe.lastVerified})
                    </p>
                    <div className="mt-4 flex flex-wrap gap-5 text-xs uppercase tracking-[0.18em]">
                      <a
                        href={cafe.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link text-espresso hover:text-caramel-dark"
                      >
                        Directions to {cafe.name}{" "}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      {cafe.officialWebsiteUrl ? (
                        <a
                          href={cafe.officialWebsiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link text-espresso hover:text-caramel-dark"
                        >
                          {cafe.name} website{" "}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="border-t border-espresso/14 pt-8 text-xs leading-relaxed text-espresso/75">
            <h2 className="editorial-label text-caramel-dark">
              Selection Methodology
            </h2>
            <p className="mt-2">{guide.methodology}</p>
            {guide.sources.length > 0 ? (
              <div className="mt-4">
                <p className="font-medium text-espresso">Sources:</p>
                <ul className="mt-1 list-disc space-y-1 pl-5">
                  {guide.sources.map((src) => (
                    <li key={src}>
                      <a
                        href={src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-caramel-dark"
                      >
                        {formatSourceLabel(src)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>

          {siblingGuides.length > 0 ? (
            <section className="border-t border-espresso/14 pt-10">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-display-serif text-3xl font-light text-espresso">
                  Explore Other Haryana Café Guides
                </h2>
                <Link
                  href="/cafe-guides/haryana"
                  className="editorial-link text-xs uppercase tracking-[0.18em] text-caramel-dark hover:text-espresso"
                >
                  All Haryana districts
                </Link>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {siblingGuides.map((other) => (
                  <Link
                    key={other.id}
                    href={other.urlPath}
                    className="group border border-espresso/14 bg-cream-muted/35 p-5 transition-colors hover:border-espresso"
                  >
                    <p className="editorial-label text-caramel-dark">
                      {other.city === "Multiple" ? "Haryana Overview" : other.city}
                    </p>
                    <p className="mt-2 font-display-serif text-xl text-espresso group-hover:text-caramel-dark">
                      {other.title}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          <section className="flex flex-col items-start justify-between gap-6 border-t border-espresso/14 pt-10 sm:flex-row sm:items-center">
            <div>
              <p className="editorial-label text-caramel-dark">
                Visit EMBER &amp; ORCHID
              </p>
              <p className="mt-1.5 font-display-serif text-2xl text-espresso">
                Passing through Southern Haryana? Visit our café in Rewari.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <EditorialLinkButton href="/visit" variant="primary-light" withArrow>
                Visit Rewari Café
              </EditorialLinkButton>
              <EditorialLinkButton href="/menu" variant="outline-light">
                Explore Menu
              </EditorialLinkButton>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
