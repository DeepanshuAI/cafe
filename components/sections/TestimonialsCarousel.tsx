"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, Quote } from "lucide-react";
import { REVIEWS_CONFIG } from "@/lib/business-config";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Restrained manual slider for guest reviews. Never auto-advances and never
 * publishes fabricated names, ratings, or review counts.
 */
export function TestimonialsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const items = REVIEWS_CONFIG.items;
  const hasVerifiedRating =
    REVIEWS_CONFIG.verifiedAverageRating !== null &&
    REVIEWS_CONFIG.verifiedReviewCount !== null &&
    REVIEWS_CONFIG.verifiedPlatformName;

  const scrollToSlide = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(items.length - 1, nextIdx));
    setActiveSlide(clamped);
    const container = scrollRef.current;
    if (!container) return;
    const child = container.children[clamped] as HTMLElement | undefined;
    if (child) {
      container.scrollTo({
        left: child.offsetLeft - container.offsetLeft,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-cream py-24 text-espresso md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 border-b border-espresso/14 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="editorial-label text-caramel-dark">
              08 — Customer Experiences
            </p>
            <h2
              id="testimonials-heading"
              style={{ fontSize: "var(--type-display)" }}
              className="mt-4 font-display-serif font-light leading-[1.02] tracking-[-0.02em]"
            >
              A place worth{" "}
              <em className="italic font-normal">coming back to.</em>
            </h2>
          </Reveal>

          <Reveal
            delay={0.1}
            className="flex flex-wrap items-center justify-between gap-6 lg:justify-end"
          >
            {/* Verified Rating Slot or Honest Placeholder */}
            <div className="border border-espresso/16 bg-cream-muted/55 px-5 py-3">
              {hasVerifiedRating ? (
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display-serif text-3xl text-espresso">
                    {REVIEWS_CONFIG.verifiedAverageRating?.toFixed(1)}
                  </span>
                  <span className="text-xs text-espresso/75">
                    / 5 · {REVIEWS_CONFIG.verifiedReviewCount} reviews on{" "}
                    {REVIEWS_CONFIG.verifiedPlatformName}
                  </span>
                </div>
              ) : (
                <div className="space-y-0.5">
                  <p className="editorial-label text-caramel-dark">
                    Google Rating Slot
                  </p>
                  <p className="text-xs text-espresso/75">
                    Connect verified reviews in{" "}
                    <span className="font-medium">lib/business-config.ts</span>
                  </p>
                </div>
              )}
            </div>

            {/* Manual Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide - 1)}
                disabled={activeSlide === 0}
                aria-label="Previous review card"
                className="inline-flex h-11 w-11 items-center justify-center border border-espresso/25 text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-cream disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide + 1)}
                disabled={activeSlide >= items.length - 1}
                aria-label="Next review card"
                className="inline-flex h-11 w-11 items-center justify-center border border-espresso/25 text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-cream disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>

        {/* Manual Horizontal Scroll Track */}
        <div
          ref={scrollRef}
          onScroll={(e) => {
            const el = e.currentTarget;
            if (!el.firstElementChild) return;
            const cardWidth = (el.firstElementChild as HTMLElement).offsetWidth;
            const approx = Math.round(el.scrollLeft / Math.max(cardWidth, 1));
            if (approx !== activeSlide) {
              setActiveSlide(Math.max(0, Math.min(items.length - 1, approx)));
            }
          }}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible"
        >
          {items.map((review) => (
            <article
              key={review.id}
              className="flex min-w-[85%] snap-start flex-col justify-between border border-espresso/14 bg-cream-muted/40 p-7 sm:min-w-[65%] md:min-w-0 lg:p-9"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <Quote
                    className="h-5 w-5 text-caramel-dark/70"
                    aria-hidden="true"
                  />
                  {review.isPlaceholder ? (
                    <span className="editorial-label border border-espresso/20 px-2.5 py-0.5 text-[10px] text-taupe-dark">
                      Editable Placeholder
                    </span>
                  ) : review.rating !== null ? (
                    <span className="text-xs font-medium tracking-[0.14em] text-espresso">
                      {review.rating} / 5
                    </span>
                  ) : null}
                </div>

                <blockquote className="mt-7 font-display-serif text-2xl font-light leading-[1.32] text-espresso">
                  “{review.quote}”
                </blockquote>
              </div>

              <footer className="mt-9 flex items-baseline justify-between gap-4 border-t border-espresso/12 pt-4 text-xs">
                <div>
                  <p className="font-medium text-espresso">
                    {review.authorLabel}
                  </p>
                  <p className="mt-0.5 text-taupe-dark">{review.platform}</p>
                </div>
                <span className="editorial-label text-taupe-dark">
                  {review.dateLabel}
                </span>
              </footer>
            </article>
          ))}
        </div>

        {REVIEWS_CONFIG.googleReviewsUrl ? (
          <div className="mt-8">
            <a
              href={REVIEWS_CONFIG.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-xs uppercase tracking-[0.2em] text-espresso hover:text-caramel-dark"
            >
              Read all verified reviews
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        ) : (
          <p className="mt-8 text-xs text-taupe-dark">
            Authenticity note: No fabricated customer quotes or ratings are
            displayed. Supply verified reviews with permission before launch.
          </p>
        )}
      </div>
    </section>
  );
}
