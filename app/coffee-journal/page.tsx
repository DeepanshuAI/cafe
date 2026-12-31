import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { COFFEE_JOURNAL_ARTICLES } from "@/lib/coffee-journal-data";
import { SITE_CONFIG } from "@/lib/business-config";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  serializeJsonLd,
} from "@/lib/schema";
import { EditorialLinkButton } from "@/components/ui/EditorialButton";

export const metadata: Metadata = buildPageMetadata({
  title: "Coffee Journal — Brewing & Café Guides",
  description: `Read practical coffee education and café guides from ${SITE_CONFIG.brandName}: cappuccino vs latte vs flat white, cold brew extraction, choosing coffee beans, and menu pairings.`,
  path: "/coffee-journal",
  image: "/images/gallery-details.jpg",
  imageAlt:
    "Whole roasted coffee beans beside a matte ceramic pour-over dripper and linen",
});

export default function CoffeeJournalIndexPage() {
  const collectionJsonLd = serializeJsonLd(
    buildCollectionPageSchema({
      name: `${SITE_CONFIG.brandName} Coffee Journal`,
      description:
        "Original coffee brewing guides, drink comparisons, bean selection notes, and café menu pairings.",
      path: "/coffee-journal",
    })
  );
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Coffee Journal", path: "/coffee-journal" },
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
            Coffee Journal
          </span>
        </nav>

        <header className="mt-8 grid gap-8 border-b border-espresso/14 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="editorial-label text-caramel-dark">
              {SITE_CONFIG.brandName} · Coffee Education &amp; Notes
            </p>
            <h1
              style={{ fontSize: "var(--type-display)" }}
              className="mt-4 font-display-serif font-light leading-[1.01] tracking-[-0.02em]"
            >
              Coffee Journal —{" "}
              <em className="italic font-normal">
                Brewing, Craft &amp; Café Guides.
              </em>
            </h1>
          </div>
          <p className="text-base leading-relaxed text-espresso/78 lg:col-span-4">
            Clear explanations of espresso ratios, cold-steeped extraction,
            whole-bean selection, and thoughtful pairings from behind our bar.
          </p>
        </header>

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {COFFEE_JOURNAL_ARTICLES.map((article, index) => (
            <article
              key={article.slug}
              className="group flex flex-col justify-between border border-espresso/14 bg-cream-muted/35"
            >
              <Link
                href={`/coffee-journal/${article.slug}`}
                className="block flex-1"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-muted">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    priority={index < 2}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-7 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="editorial-label text-caramel-dark">
                      {article.category}
                    </span>
                    <span className="text-xs text-taupe-dark">
                      {article.readTime}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display-serif text-3xl font-light leading-snug text-espresso transition-colors group-hover:text-caramel-dark">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-espresso/78">
                    {article.excerpt}
                  </p>
                </div>
              </Link>

              <div className="flex items-center justify-between border-t border-espresso/12 px-7 py-4 sm:px-8">
                <span className="text-xs text-taupe-dark">
                  Updated {article.updatedAt}
                </span>
                <Link
                  href={`/coffee-journal/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-espresso group-hover:text-caramel-dark"
                >
                  Read guide
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-espresso/16 pt-12 sm:flex-row sm:items-center">
          <div>
            <p className="editorial-label text-caramel-dark">
              Taste the craft in person
            </p>
            <h2 className="mt-1.5 font-display-serif text-3xl text-espresso">
              Explore espresso, ceremonial matcha, and seasonal plates
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <EditorialLinkButton href="/menu" variant="primary-light" withArrow>
              View Full Menu
            </EditorialLinkButton>
            <EditorialLinkButton href="/visit" variant="outline-light">
              Plan Your Visit
            </EditorialLinkButton>
          </div>
        </section>
      </div>
    </div>
  );
}
