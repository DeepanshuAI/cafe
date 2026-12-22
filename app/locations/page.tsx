import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ChevronRight, MapPin } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import {
  getIndexableLocations,
  SEO_MODE,
  SEO_MODE_META,
} from "@/lib/seo-config";
import { buildBreadcrumbSchema, serializeJsonLd } from "@/lib/schema";
import { EditorialLinkButton } from "@/components/ui/EditorialButton";

const branches = getIndexableLocations();
const shouldIndex = SEO_MODE === "MULTI_LOCATION_CAFE" && branches.length > 0;

export const metadata: Metadata = buildPageMetadata({
  title: "Locations",
  description:
    "Verified physical locations for EMBER & ORCHID. No placeholder branches are published or indexed.",
  path: "/locations",
  noIndex: !shouldIndex,
});

export default function LocationsIndexPage() {
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Locations", path: "/locations" },
    ])
  );

  return (
    <div className="bg-cream pt-28 pb-24 text-espresso md:pt-36 md:pb-32">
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
            Locations
          </span>
        </nav>

        <header className="mt-8 border-b border-espresso/14 pb-10">
          <p className="editorial-label text-caramel-dark">
            SEO Mode: {SEO_MODE_META[SEO_MODE].label}
          </p>
          <h1
            style={{ fontSize: "var(--type-display)" }}
            className="mt-3 font-display-serif font-light leading-tight"
          >
            Our <em className="italic font-normal">Locations.</em>
          </h1>
        </header>

        {branches.length === 0 ? (
          <div className="mt-12 max-w-2xl border border-espresso/16 bg-cream-muted/55 p-8 sm:p-10">
            <p className="editorial-label text-caramel-dark">
              Google Compliance Guardrail · Noindex Active
            </p>
            <h2 className="mt-3 font-display-serif text-3xl text-espresso">
              Operating as a single-location café
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-espresso/80">
              In compliance with Google Search Central doorway-page guidelines,
              branch pages are disabled and marked <code>noindex</code> until
              real, physically operating branches are verified in{" "}
              <code>lib/seo-config.ts</code> with{" "}
              <code>NEXT_PUBLIC_SEO_MODE=MULTI_LOCATION_CAFE</code>.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <EditorialLinkButton href="/visit" variant="primary-light" withArrow>
                Visit Our Café
              </EditorialLinkButton>
              <EditorialLinkButton href="/seo-strategy" variant="outline-light">
                Geo-SEO Strategy Hub
              </EditorialLinkButton>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {branches.map((branch) => (
              <Link
                key={branch.slug}
                href={`/locations/${branch.slug}`}
                className="group block border border-espresso/14 bg-cream-muted/35 transition-colors hover:border-espresso"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-muted">
                  <Image
                    src={branch.interiorImage}
                    alt={branch.interiorImageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="editorial-label text-caramel-dark">
                    {branch.city}, {branch.state}
                  </p>
                  <h2 className="mt-2 font-display-serif text-3xl text-espresso">
                    {branch.branchName}
                  </h2>
                  <p className="mt-2 flex items-start gap-2 text-xs text-espresso/75">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-caramel-dark" />
                    <span>
                      {branch.streetAddress}, {branch.neighbourhood}
                    </span>
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-espresso group-hover:text-caramel-dark">
                    Branch details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
