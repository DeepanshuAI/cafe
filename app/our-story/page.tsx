import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  BUSINESS_CONFIG,
  SITE_CONFIG,
  getVerifiedCityState,
} from "@/lib/business-config";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, serializeJsonLd } from "@/lib/schema";
import { STORY_PILLARS } from "@/lib/experience-data";
import { EditorialLinkButton } from "@/components/ui/EditorialButton";
import { CurtainImageReveal, Reveal } from "@/components/ui/Reveal";
import { OrchidMark } from "@/components/ui/OrchidMark";

const verifiedCityState = getVerifiedCityState();

export const metadata: Metadata = buildPageMetadata({
  title: verifiedCityState
    ? `Our Story — Coffee Shop in ${BUSINESS_CONFIG.address.city}, ${BUSINESS_CONFIG.address.state}`
    : "Our Story — Coffee Craft & Hospitality",
  description: `Discover the story behind ${SITE_CONFIG.brandName}, a specialty coffee shop in ${verifiedCityState ?? "Haryana"} shaped around small-batch espresso extraction, natural travertine, and quiet hospitality.`,
  path: "/our-story",
  image: "/images/story-craft.jpg",
  imageAlt: "Barista pouring microfoam latte art inside EMBER & ORCHID",
});

export default function OurStoryPage() {
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Our Story", path: "/our-story" },
    ])
  );

  return (
    <div className="bg-cream pt-28 text-espresso md:pt-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />

      <div className="mx-auto max-w-[1440px] px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-taupe-dark"
        >
          <Link href="/" className="hover:text-espresso">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span aria-current="page" className="text-espresso">
            Our Story
          </span>
        </nav>

        <header className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="editorial-label text-caramel-dark">
              Our Story · Philosophy
            </p>
            <h1
              style={{ fontSize: "var(--type-display)" }}
              className="mt-4 font-display-serif font-light leading-[1.01] tracking-[-0.02em]"
            >
              {verifiedCityState
                ? `A ${BUSINESS_CONFIG.address.city} Café Built Around `
                : "A Café Built Around "}
              <em className="italic font-normal text-caramel-dark">
                Coffee Craft &amp; Quiet Hospitality.
              </em>
            </h1>
          </div>
          <p className="text-base leading-relaxed text-espresso/78 lg:col-span-4">
            Created for calm mornings, unhurried afternoon conversations, and
            honest seasonal food served without rush.
          </p>
        </header>

        {/* Opening Image & Narrative Spread */}
        <div className="mt-16 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <CurtainImageReveal className="aspect-[3/4] w-full bg-cream-muted">
              <Image
                src="/images/story-craft.jpg"
                alt="Close-up editorial photograph of barista hands pouring microfoam latte art into dark stoneware"
                width={900}
                height={1200}
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="h-full w-full object-cover"
              />
            </CurtainImageReveal>
            <p className="mt-3 text-xs text-taupe-dark">
              Microfoam texturing and stoneware service at the espresso bar.
            </p>
          </div>

          <div className="space-y-7 text-base leading-relaxed text-espresso/82 lg:col-span-7 lg:pt-6">
            <h2 className="font-display-serif text-3xl font-light text-espresso sm:text-4xl">
              Why the café exists
            </h2>
            <p>
              Most neighbourhood coffee shops split into two extremes: loud
              grab-and-go counters built purely for turnover, or intimidating
              tasting rooms that forget how warmth feels. Ember &amp; Orchid
              sits deliberately between the two.
            </p>
            <p>
              We believe the ritual begins before the first sip—in the glow of
              amber pendants at dusk, the quiet weight of a ceramic handle, the
              scent of buttered pastry lamination drifting past the door, and
              the relief of sitting down without feeling rushed out of your
              chair.
            </p>
            <p className="border-l-2 border-caramel pl-6 font-display-serif text-2xl italic leading-snug text-espresso">
              “A café should feel like stepping into a gentler pace of the day.”
            </p>
            <p>
              From balanced double espresso and ceremonial whisked matcha to
              savoury sourdough tartines, every chapter on our{" "}
              <Link
                href="/menu"
                className="underline decoration-caramel-dark/50 underline-offset-4 hover:text-caramel-dark"
              >
                café menu
              </Link>{" "}
              is designed to pair thoughtfully and leave room for conversation.
            </p>
          </div>
        </div>
      </div>

      {/* Pillars — Dark Contrast Band */}
      <section
        aria-labelledby="pillars-heading"
        className="dark-section film-grain bg-espresso py-24 text-cream md:py-32"
      >
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-5 border-b border-cream/15 pb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="editorial-label text-caramel">How we work</p>
              <h2
                id="pillars-heading"
                style={{ fontSize: "var(--type-h2)" }}
                className="mt-3 font-display-serif font-light"
              >
                Four quiet commitments.
              </h2>
            </div>
            <OrchidMark
              className="h-9 w-9"
              strokePrimary="#F5EFE5"
              strokeAccent="#BA7753"
            />
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {STORY_PILLARS.map((pillar, idx) => (
              <Reveal
                key={pillar.number}
                delay={idx * 0.06}
                className="border-t border-cream/16 pt-6"
              >
                <span className="editorial-label text-caramel">
                  {pillar.number}
                </span>
                <h3 className="mt-4 font-display-serif text-2xl text-cream">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/75">
                  {pillar.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Closing */}
      <section className="bg-cream-muted py-20 text-espresso md:py-24">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center lg:px-12">
          <div>
            <p className="editorial-label text-caramel-dark">
              Continue exploring
            </p>
            <h2 className="mt-2 font-display-serif text-4xl font-light">
              Come sit for a spell.
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <EditorialLinkButton href="/visit" variant="primary-light" withArrow>
              Plan Your Visit
            </EditorialLinkButton>
            <EditorialLinkButton href="/menu" variant="outline-light">
              Explore Menu
            </EditorialLinkButton>
            <EditorialLinkButton href="/coffee-journal" variant="outline-light">
              Coffee Journal
            </EditorialLinkButton>
          </div>
        </div>
      </section>
    </div>
  );
}
