import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronRight, Clock, MapPin, Phone } from "lucide-react";
import { getIndexableLocations } from "@/lib/seo-config";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildBranchLocalBusinessSchema,
  buildBreadcrumbSchema,
  serializeJsonLd,
} from "@/lib/schema";

interface LocationDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getIndexableLocations().map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params,
}: LocationDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const branch = getIndexableLocations().find((l) => l.slug === slug);
  if (!branch) {
    return buildPageMetadata({
      title: "Location Not Found",
      description: "No verified café branch exists at this route.",
      path: `/locations/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${branch.branchName} — Café in ${branch.city}, ${branch.state}`,
    description: `Visit EMBER & ORCHID ${branch.branchName} in ${branch.neighbourhood}, ${branch.city}. Verified address, hours, phone, directions, and local notes.`,
    path: `/locations/${branch.slug}`,
    image: branch.interiorImage,
    imageAlt: branch.interiorImageAlt,
  });
}

export default async function LocationDetailPage({
  params,
}: LocationDetailProps) {
  const { slug } = await params;
  const branch = getIndexableLocations().find((l) => l.slug === slug);
  if (!branch) {
    notFound();
  }

  const branchJsonLd = serializeJsonLd(buildBranchLocalBusinessSchema(branch));
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Locations", path: "/locations" },
      { name: branch.branchName, path: `/locations/${branch.slug}` },
    ])
  );

  return (
    <div className="bg-cream pt-28 pb-24 text-espresso md:pt-36 md:pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: branchJsonLd }}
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
          <Link href="/locations" className="hover:text-espresso">
            Locations
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span aria-current="page" className="text-espresso">
            {branch.branchName}
          </span>
        </nav>

        <header className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end border-b border-espresso/14 pb-10">
          <div className="lg:col-span-8">
            <p className="editorial-label text-caramel-dark">
              {branch.neighbourhood} · {branch.city}, {branch.state}
            </p>
            <h1
              style={{ fontSize: "var(--type-display)" }}
              className="mt-3 font-display-serif font-light leading-tight"
            >
              {branch.branchName}
            </h1>
          </div>
          <p className="text-sm text-taupe-dark lg:col-span-4 lg:text-right">
            Last verified: {branch.lastVerified}
          </p>
        </header>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-muted">
              <Image
                src={branch.interiorImage}
                alt={branch.interiorImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="mt-6 text-base leading-relaxed text-espresso/82">
              {branch.localNotes}
            </p>
            <p className="mt-4 text-sm text-espresso/75">
              {branch.menuAvailabilityNote}
            </p>
          </div>

          <div className="space-y-8 lg:col-span-6">
            <div className="border-b border-espresso/14 pb-6">
              <p className="editorial-label flex items-center gap-2 text-taupe-dark">
                <MapPin className="h-3.5 w-3.5 text-caramel-dark" />
                Address
              </p>
              <address className="mt-2 not-italic text-base text-espresso">
                {branch.streetAddress}, {branch.neighbourhood}, {branch.city},{" "}
                {branch.state} {branch.postalCode}
              </address>
              <a
                href={branch.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link mt-4 text-xs uppercase tracking-[0.2em] text-caramel-dark hover:text-espresso"
              >
                Get Directions <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="border-b border-espresso/14 pb-6">
              <p className="editorial-label flex items-center gap-2 text-taupe-dark">
                <Phone className="h-3.5 w-3.5 text-caramel-dark" />
                Telephone
              </p>
              <a
                href={`tel:${branch.phoneE164}`}
                className="editorial-link mt-2 text-base text-espresso hover:text-caramel-dark"
              >
                {branch.phoneDisplay}
              </a>
            </div>

            <div className="border-b border-espresso/14 pb-6">
              <p className="editorial-label flex items-center gap-2 text-taupe-dark">
                <Clock className="h-3.5 w-3.5 text-caramel-dark" />
                Opening Hours
              </p>
              <dl className="mt-3 divide-y divide-espresso/10 text-sm">
                {branch.hours.map((h) => (
                  <div
                    key={h.dayOfWeek}
                    className="flex justify-between py-2"
                  >
                    <dt>{h.label}</dt>
                    <dd className="tabular-nums text-espresso/78">
                      {h.opens && h.closes ? `${h.opens} – ${h.closes}` : "Closed"}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {branch.nearbyLandmarks.length > 0 ? (
              <div>
                <p className="editorial-label text-taupe-dark">
                  Nearby Landmarks
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {branch.nearbyLandmarks.map((lm) => (
                    <li
                      key={lm}
                      className="border border-espresso/18 px-3 py-1 text-xs"
                    >
                      {lm}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
