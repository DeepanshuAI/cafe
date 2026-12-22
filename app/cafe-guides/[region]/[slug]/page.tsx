import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronRight, Info } from "lucide-react";
import {
  getAllGuides,
  getGuide,
  isGuideIndexable,
} from "@/lib/seo-content-cms";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildEditorialGuideSchema,
  serializeJsonLd,
} from "@/lib/schema";

interface GuideDetailProps {
  params: Promise<{ region: string; slug: string }>;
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
    title: guide.title,
    description: guide.metaDescription,
    path: guide.urlPath,
    noIndex: !isGuideIndexable(guide),
    type: "article",
  });
}

export default async function CafeGuideDetailPage({ params }: GuideDetailProps) {
  const { region, slug } = await params;
  const guide = getGuide(region, slug);
  if (!guide) {
    notFound();
  }

  const indexable = isGuideIndexable(guide);
  const articleJsonLd = serializeJsonLd(buildEditorialGuideSchema(guide));
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Café Guides", path: "/cafe-guides" },
      {
        name: guide.regionSlug.charAt(0).toUpperCase() + guide.regionSlug.slice(1),
        path: `/cafe-guides/${guide.regionSlug}`,
      },
      { name: guide.city, path: guide.urlPath },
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
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link
            href={`/cafe-guides/${guide.regionSlug}`}
            className="hover:text-espresso capitalize"
          >
            {guide.regionSlug}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span aria-current="page" className="text-espresso">
            {guide.city}
          </span>
        </nav>

        <header className="mt-8 border-b border-espresso/14 pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="editorial-label text-caramel-dark">
              {guide.city}, {guide.state} · Editorial Guide
            </span>
            <span className="border border-espresso/20 px-2.5 py-0.5 font-sans text-[10px] uppercase tracking-[0.14em] text-taupe-dark">
              {indexable ? "Published · Indexable" : "Draft · Noindex"}
            </span>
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
            Target query: <strong>{guide.targetKeyword}</strong> · Last updated:{" "}
            {guide.lastUpdated}
          </p>
        </header>

        {!indexable ? (
          <div className="mt-8 flex items-start gap-3 border border-espresso/16 bg-cream-muted/60 px-5 py-4 text-xs text-espresso/82">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-caramel-dark" />
            <p>
              <strong>Editorial Draft Safeguard:</strong> This guide is marked{" "}
              <code>noindex</code> and excluded from <code>sitemap.xml</code>.
              Add verified independent café listings inside{" "}
              <code>content/seo-guides/guides.json</code>, set{" "}
              <code>status: &quot;published&quot;</code>,{" "}
              <code>indexable: true</code>, and enable{" "}
              <code>NEXT_PUBLIC_SEO_MODE=CAFE_DISCOVERY_GUIDE</code> before
              submitting to Google.
            </p>
          </div>
        ) : null}

        <div className="mt-10 space-y-10">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display-serif text-3xl font-light text-espresso">
                {section.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-espresso/80">
                {section.body}
              </p>
            </section>
          ))}

          {/* Verified Listings */}
          <section className="border-t border-espresso/14 pt-10">
            <h2 className="font-display-serif text-3xl font-light text-espresso">
              Verified Independent Cafés ({guide.verifiedCafes.length})
            </h2>
            <p className="mt-2 text-xs text-taupe-dark">
              Independent businesses featured in editorial guides are operated
              separately from EMBER & ORCHID.
            </p>

            {guide.verifiedCafes.length === 0 ? (
              <div className="mt-6 border border-dashed border-espresso/25 bg-cream-muted/40 p-7 text-sm text-espresso/75">
                No verified cafés added yet. Populate <code>verifiedCafes</code>{" "}
                in <code>content/seo-guides/guides.json</code> — never publish
                fabricated businesses or placeholder reviews.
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
                      {cafe.neighbourhood} · {cafe.openingHours}
                      {cafe.priceBand ? ` · ${cafe.priceBand}` : ""}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-espresso/80">
                      {cafe.description}
                    </p>
                    <p className="mt-2 text-xs text-espresso/70">
                      {cafe.address} (Verified: {cafe.lastVerified})
                    </p>
                    <div className="mt-4 flex flex-wrap gap-5 text-xs uppercase tracking-[0.18em]">
                      <a
                        href={cafe.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link text-espresso hover:text-caramel-dark"
                      >
                        Directions <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      {cafe.officialWebsiteUrl ? (
                        <a
                          href={cafe.officialWebsiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link text-espresso hover:text-caramel-dark"
                        >
                          Official Website{" "}
                          <ArrowUpRight className="h-3.5 w-3.5" />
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
                <ul className="mt-1 list-disc pl-5 space-y-1">
                  {guide.sources.map((src) => (
                    <li key={src}>
                      <a
                        href={src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-caramel-dark"
                      >
                        {src}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>
        </div>
      </div>
    </article>
  );
}
