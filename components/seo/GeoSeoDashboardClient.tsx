"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ExternalLink, Search } from "lucide-react";
import {
  HARYANA_DISTRICTS,
  HARYANA_SOURCE_NOTE,
  INDIA_TOURISM_DESTINATIONS,
  KEYWORD_PAGE_MAP,
  SEO_KPI_FRAMEWORK,
} from "@/lib/geo-seo-data";
import {
  BUSINESS_CONFIG,
  IS_USING_DEFAULT_VERCEL_URL,
  SITE_CONFIG,
} from "@/lib/business-config";
import { COFFEE_JOURNAL_ARTICLES } from "@/lib/coffee-journal-data";
import { SEO_MODE, SEO_MODE_META } from "@/lib/seo-config";
import type { SeoGuideEntry } from "@/lib/seo-content-cms";

const TIERS = ["All", "Tier 1", "Tier 2", "Tier 3"] as const;

export function GeoSeoDashboardClient({ guides }: { guides: SeoGuideEntry[] }) {
  const [query, setQuery] = useState("");
  const [tier, setTier] = useState<(typeof TIERS)[number]>("All");

  const filteredDistricts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HARYANA_DISTRICTS.filter((d) => {
      if (tier !== "All" && d.priorityTier !== tier) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.division.toLowerCase().includes(q) ||
        d.majorTowns.some((t) => t.toLowerCase().includes(q)) ||
        d.keywordPatterns.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, tier]);

  const counts = {
    total: HARYANA_DISTRICTS.length,
    candidates: HARYANA_DISTRICTS.filter(
      (d) => d.recommendedAction === "editorial_guide_candidate"
    ).length,
    clustered: HARYANA_DISTRICTS.filter(
      (d) => d.recommendedAction === "regional_cluster_only"
    ).length,
    hold: HARYANA_DISTRICTS.filter(
      (d) => d.recommendedAction === "hold_no_page"
    ).length,
  };

  return (
    <div className="space-y-20">
      {/* Operating Mode Summary */}
      <section className="grid gap-6 md:grid-cols-4">
        <div className="border border-espresso/16 bg-espresso p-6 text-cream md:col-span-2">
          <p className="editorial-label text-caramel">Active SEO Mode</p>
          <p className="mt-2 font-display-serif text-3xl">
            {SEO_MODE_META[SEO_MODE].label}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-cream/78">
            {SEO_MODE_META[SEO_MODE].summary}
          </p>
          <p className="mt-4 font-mono text-[11px] text-taupe">
            NEXT_PUBLIC_SEO_MODE={SEO_MODE} · SITE_URL={SITE_CONFIG.siteUrl}
            {IS_USING_DEFAULT_VERCEL_URL ? " (DEFAULT VERCEL URL — OPTIONAL CUSTOM DOMAIN)" : ""}
          </p>
        </div>

        <div className="border border-espresso/14 bg-cream-muted/45 p-6">
          <p className="editorial-label text-caramel-dark">Haryana &amp; Journal</p>
          <p className="mt-2 font-display-serif text-4xl">{counts.total}</p>
          <p className="mt-2 text-xs text-espresso/75">
            {counts.candidates} guide candidates · {counts.clustered} regional ·{" "}
            {counts.hold} hold · {COFFEE_JOURNAL_ARTICLES.length} Coffee Journal
            articles live
          </p>
        </div>

        <div className="border border-espresso/14 bg-cream-muted/45 p-6">
          <p className="editorial-label text-caramel-dark">NAP &amp; CMS Status</p>
          <p className="mt-2 font-display-serif text-3xl">
            {BUSINESS_CONFIG.address.verified ? "Verified NAP" : "NAP Pending"}
          </p>
          <p className="mt-2 text-xs text-espresso/75">
            {guides.filter((g) => g.status === "published" && g.indexable).length}{" "}
            geo-guides published ·{" "}
            {guides.filter((g) => g.status === "draft").length} draft (noindex)
          </p>
        </div>
      </section>

      {/* Haryana 23-District Explorer */}
      <section>
        <div className="flex flex-col gap-6 border-b border-espresso/14 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="editorial-label text-caramel-dark">
              Module B — Haryana Opportunity Database
            </p>
            <h2 className="mt-2 font-display-serif text-3xl sm:text-4xl font-light">
              All 23 Official Districts
            </h2>
            <p className="mt-2 max-w-3xl text-xs leading-relaxed text-taupe-dark">
              {HARYANA_SOURCE_NOTE}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-taupe-dark"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search district or town..."
                aria-label="Search Haryana districts"
                className="min-h-[40px] border border-espresso/22 bg-cream pl-9 pr-3 text-xs focus:border-caramel-dark focus:outline-none"
              />
            </div>

            <div className="flex border border-espresso/18">
              {TIERS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTier(t)}
                  className={`px-3 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.14em] transition-colors ${
                    tier === t
                      ? "bg-espresso text-cream"
                      : "text-espresso/75 hover:bg-cream-muted"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto border border-espresso/14">
          <table className="w-full min-w-[920px] border-collapse text-left text-xs">
            <thead className="bg-cream-muted/70 text-[10px] uppercase tracking-[0.16em] text-espresso/80">
              <tr>
                <th className="p-3.5 font-medium">District / Portal</th>
                <th className="p-3.5 font-medium">Tier</th>
                <th className="p-3.5 font-medium">Towns & Key Areas</th>
                <th className="p-3.5 font-medium">Attractions</th>
                <th className="p-3.5 font-medium">Keyword Patterns</th>
                <th className="p-3.5 font-medium">Recommended Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-espresso/10">
              {filteredDistricts.map((d) => (
                <tr key={d.name} className="align-top hover:bg-cream-muted/30">
                  <td className="p-3.5">
                    <p className="font-medium text-espresso">
                      {d.name}
                      {d.isNewDistrict ? (
                        <span className="ml-2 border border-sage-dark/40 px-1.5 py-0.5 text-[9px] uppercase tracking-[0.12em] text-sage-dark">
                          New 2025
                        </span>
                      ) : null}
                    </p>
                    <p className="mt-0.5 text-taupe-dark">{d.division} Div.</p>
                    {d.officialPortal ? (
                      <a
                        href={d.officialPortal}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-[10px] text-caramel-dark underline"
                      >
                        Portal <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    ) : null}
                  </td>
                  <td className="p-3.5 font-medium whitespace-nowrap">
                    {d.priorityTier}
                  </td>
                  <td className="p-3.5 max-w-[210px] text-espresso/80">
                    <p>{d.majorTowns.join(", ")}</p>
                    <p className="mt-1 text-taupe-dark">
                      {d.commercialAreas.slice(0, 3).join(" · ")}
                    </p>
                  </td>
                  <td className="p-3.5 max-w-[180px] text-espresso/75">
                    {d.touristAttractions.join(", ")}
                  </td>
                  <td className="p-3.5 max-w-[210px] text-espresso/78">
                    {d.keywordPatterns.join(" · ")}
                  </td>
                  <td className="p-3.5 max-w-[200px]">
                    <span className="inline-block border border-espresso/20 px-2 py-0.5 text-[10px] uppercase tracking-[0.12em]">
                      {d.recommendedAction.replaceAll("_", " ")}
                    </span>
                    <p className="mt-1.5 text-[11px] text-taupe-dark">
                      {d.relevanceNote}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* India 20 Destinations */}
      <section>
        <div className="border-b border-espresso/14 pb-5">
          <p className="editorial-label text-caramel-dark">
            Module C — India Tourism SEO
          </p>
          <h2 className="mt-2 font-display-serif text-3xl sm:text-4xl font-light">
            20 Destination Opportunity Blueprints
          </h2>
          <p className="mt-2 text-xs text-taupe-dark">
            No fabricated search volumes or rankings. Validate real demand in
            Google Search Console / Keyword Planner before writing and verifying
            each guide.
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {INDIA_TOURISM_DESTINATIONS.map((dest) => (
            <div
              key={dest.cityOrRegion}
              className="flex flex-col justify-between border border-espresso/12 bg-cream-muted/25 p-5 text-xs"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display-serif text-2xl text-espresso">
                    {dest.cityOrRegion}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-caramel-dark">
                    {dest.region}
                  </span>
                </div>
                <p className="text-taupe-dark">{dest.stateOrUt}</p>
                <p className="mt-2.5 font-medium text-espresso">
                  {dest.proposedTitle}
                </p>
                <p className="mt-1.5 leading-relaxed text-espresso/75">
                  {dest.editorialAngle}
                </p>
              </div>
              <div className="mt-4 border-t border-espresso/10 pt-2.5 text-[10px] text-taupe-dark">
                <p>{dest.seasonalityNote}</p>
                <p className="mt-1 font-mono">{dest.proposedSlug}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Keyword-to-Page Cannibalization Guard */}
      <section>
        <div className="border-b border-espresso/14 pb-5">
          <p className="editorial-label text-caramel-dark">
            Module E — Keyword-to-Page Mapping
          </p>
          <h2 className="mt-2 font-display-serif text-3xl sm:text-4xl font-light">
            Cannibalization Guardrails
          </h2>
        </div>

        <div className="mt-6 overflow-x-auto border border-espresso/14">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs">
            <thead className="bg-cream-muted/70 text-[10px] uppercase tracking-[0.16em]">
              <tr>
                <th className="p-3.5 font-medium">Keyword Pattern</th>
                <th className="p-3.5 font-medium">Intent</th>
                <th className="p-3.5 font-medium">Primary Owner Route</th>
                <th className="p-3.5 font-medium">Rule</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-espresso/10">
              {KEYWORD_PAGE_MAP.map((row) => (
                <tr key={row.keywordPattern} className="align-top">
                  <td className="p-3.5 font-medium text-espresso">
                    {row.keywordPattern}
                  </td>
                  <td className="p-3.5 text-espresso/75">{row.intent}</td>
                  <td className="p-3.5 font-mono text-[11px] text-caramel-dark">
                    {row.primaryOwnerRoute}
                  </td>
                  <td className="p-3.5 text-espresso/78">
                    {row.cannibalizationRule}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* CMS Drafts & Monitoring KPIs */}
      <section className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="editorial-label text-caramel-dark">
            Module D — Guide CMS Queue
          </p>
          <h2 className="mt-2 font-display-serif text-3xl font-light">
            content/seo-guides/guides.json
          </h2>
          <div className="mt-5 divide-y divide-espresso/12 border-y border-espresso/12">
            {guides.map((g) => (
              <Link
                key={g.id}
                href={g.urlPath}
                className="flex items-center justify-between gap-4 py-3.5 text-xs hover:text-caramel-dark"
              >
                <div>
                  <p className="font-medium">{g.title}</p>
                  <p className="text-taupe-dark">
                    {g.status} · {g.verifiedCafes.length} verified listings ·{" "}
                    {g.indexable ? "indexable" : "noindex"}
                  </p>
                </div>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="editorial-label text-caramel-dark">
            Module H — SEO Success Measurement
          </p>
          <h2 className="mt-2 font-display-serif text-3xl font-light">
            KPI Tracking Structure (No Fabricated Metrics)
          </h2>
          <div className="mt-5 overflow-x-auto border border-espresso/14">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead className="bg-cream-muted/70 text-[10px] uppercase tracking-[0.16em]">
                <tr>
                  <th className="p-3 font-medium">Metric</th>
                  <th className="p-3 font-medium">Source</th>
                  <th className="p-3 font-medium">Cadence</th>
                  <th className="p-3 font-medium">Current Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-espresso/10">
                {SEO_KPI_FRAMEWORK.map((item) => (
                  <tr key={item.metric}>
                    <td className="p-3 font-medium text-espresso">
                      {item.metric}
                    </td>
                    <td className="p-3 text-espresso/75">{item.source}</td>
                    <td className="p-3 text-taupe-dark">{item.cadence}</td>
                    <td className="p-3 text-caramel-dark">{item.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
