import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { getAllGuides } from "@/lib/seo-content-cms";
import { GeoSeoDashboardClient } from "@/components/seo/GeoSeoDashboardClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Geo-SEO Strategy & Monitoring Hub (Internal)",
  description:
    "Internal owner-facing Geo-SEO operating mode status, 23-district Haryana research matrix, India destination blueprints, and KPI tracking structure.",
  path: "/seo-strategy",
  noIndex: true,
});

export default function SeoStrategyPage() {
  const guides = getAllGuides();

  return (
    <div className="bg-cream pt-28 pb-24 text-espresso md:pt-36 md:pb-32">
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
            Geo-SEO Strategy Hub
          </span>
        </nav>

        <header className="mt-8 mb-14 border-b border-espresso/14 pb-10">
          <p className="editorial-label text-caramel-dark">
            Internal Planning Tool · Noindex / Excluded from Sitemap
          </p>
          <h1
            style={{ fontSize: "var(--type-display)" }}
            className="mt-3 font-display-serif font-light leading-tight"
          >
            Geo-Targeted SEO <em className="italic font-normal">Architecture.</em>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-espresso/78">
            Built to scale honestly from a single real café address to
            multi-branch locations or verified editorial discovery guides across
            Haryana and India—with zero fake branches, zero doorway spam, and
            zero fabricated metrics.
          </p>
        </header>

        <GeoSeoDashboardClient guides={guides} />
      </div>
    </div>
  );
}
