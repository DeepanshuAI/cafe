import Link from "next/link";
import { REVIEWS_CONFIG } from "@/lib/business-config";
import { EditorialLinkButton } from "@/components/ui/EditorialButton";
import { Reveal } from "@/components/ui/Reveal";
import { TestimonialsClientSlider } from "@/components/sections/TestimonialsClientSlider";

const HOSPITALITY_PILLARS = [
  {
    index: "01",
    title: "Calm Morning Corners",
    summary:
      "Warm light, unhurried table pacing, and freshly pulled espresso paired with morning viennoiserie before the day speeds up.",
    detail: "Coffee & Breakfast",
  },
  {
    index: "02",
    title: "Transparent Craft & Dietary Care",
    summary:
      "Clear tasting notes, single-origin pours, plant-milk options, and explicit allergen guidance across beverages, desserts, and sourdough plates.",
    detail: "Menu Transparency",
  },
  {
    index: "03",
    title: "Unhurried Evening Atmosphere",
    summary:
      "Low amber lighting, stoneware service, botanical cold pours, and savoury plates designed for lingering rather than quick table turnover.",
    detail: "Evening Hospitality",
  },
] as const;

/**
 * Displays verified customer reviews once connected in `lib/business-config.ts`.
 * While verified guest reviews are pending, renders static hospitality pillars
 * as a pure Server Component with zero unnecessary client hydration cost.
 */
export function TestimonialsCarousel() {
  const items = REVIEWS_CONFIG.items.filter((item) => !item.isPlaceholder);

  if (items.length > 0) {
    return (
      <TestimonialsClientSlider
        items={items}
        verifiedAverageRating={REVIEWS_CONFIG.verifiedAverageRating}
        verifiedReviewCount={REVIEWS_CONFIG.verifiedReviewCount}
        verifiedPlatformName={REVIEWS_CONFIG.verifiedPlatformName}
        googleReviewsUrl={REVIEWS_CONFIG.googleReviewsUrl}
      />
    );
  }

  return (
    <section
      aria-labelledby="hospitality-heading"
      className="bg-cream py-24 text-espresso md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 border-b border-espresso/14 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="editorial-label text-caramel-dark">
              08 — Guest Hospitality
            </p>
            <h2
              id="hospitality-heading"
              style={{ fontSize: "var(--type-display)" }}
              className="mt-4 font-display-serif font-light leading-[1.02] tracking-[-0.02em]"
            >
              A place shaped to{" "}
              <em className="italic font-normal">welcome you back.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:max-w-sm">
            <p className="text-sm leading-relaxed text-espresso/76">
              Verified Google Reviews will appear here as guests visit. Every
              detail of the room is built around attentive, unhurried
              hospitality.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3 md:gap-8">
          {HOSPITALITY_PILLARS.map((pillar) => (
            <article
              key={pillar.index}
              className="flex flex-col justify-between border border-espresso/14 bg-cream-muted/40 p-7 lg:p-9"
            >
              <div>
                <span className="editorial-label text-caramel-dark">
                  {pillar.index} · {pillar.detail}
                </span>
                <h3 className="mt-4 font-display-serif text-3xl font-light text-espresso">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-espresso/78">
                  {pillar.summary}
                </p>
              </div>
              <div className="mt-8 border-t border-espresso/12 pt-4">
                <Link
                  href="/menu"
                  className="editorial-link text-xs uppercase tracking-[0.18em] text-espresso hover:text-caramel-dark"
                >
                  Explore the menu
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-espresso/12 pt-6">
          <p className="text-xs text-taupe-dark">
            Planning a morning coffee stop or small gathering in Rewari?
          </p>
          <EditorialLinkButton href="/visit#enquire" variant="outline-light" withArrow>
            Send a Visit Enquiry
          </EditorialLinkButton>
        </div>
      </div>
    </section>
  );
}
