"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Info, Printer } from "lucide-react";
import {
  formatPrice,
  MENU_CATEGORIES,
  MENU_CURRENCY_NOTE,
  MENU_ITEMS,
  type MenuCategoryId,
} from "@/lib/menu-data";
import { trackEvent } from "@/lib/analytics";
import { EditorialButton } from "@/components/ui/EditorialButton";

const DIETARY_FILTERS = [
  "All",
  "Vegan",
  "Vegetarian",
  "Dairy-Free",
  "Low Caffeine",
] as const;

type DietaryFilter = (typeof DIETARY_FILTERS)[number];

/**
 * Isolated query-param reader wrapped in its own empty Suspense boundary so the
 * full menu catalog remains 100% SSR-rendered in initial HTML for crawlers.
 */
function MenuQuerySync({
  onCategory,
}: {
  onCategory: (cat: MenuCategoryId) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const raw = searchParams.get("category") as MenuCategoryId | null;
    if (raw && MENU_CATEGORIES.some((c) => c.id === raw)) {
      onCategory(raw);
    }
  }, [searchParams, onCategory]);

  return null;
}

export function FullMenuClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    MenuCategoryId | "all"
  >("all");
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>("All");

  const visibleCategories = useMemo(() => {
    return MENU_CATEGORIES.filter(
      (cat) => selectedCategory === "all" || cat.id === selectedCategory
    ).map((cat) => ({
      ...cat,
      items: MENU_ITEMS.filter((item) => {
        if (item.category !== cat.id) return false;
        if (dietaryFilter === "All") return true;
        return item.dietaryTags.some((tag) =>
          tag.toLowerCase().includes(dietaryFilter.toLowerCase())
        );
      }),
    }));
  }, [selectedCategory, dietaryFilter]);

  return (
    <div className="mt-12">
      <Suspense fallback={null}>
        <MenuQuerySync onCategory={setSelectedCategory} />
      </Suspense>

      {/* Controls Bar */}
      <div className="no-print sticky top-[68px] z-30 -mx-5 border-y border-espresso/14 bg-cream/95 px-5 py-4 backdrop-blur-md sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Pills */}
          <div
            role="group"
            aria-label="Filter menu by category"
            className="no-scrollbar flex gap-5 overflow-x-auto pb-1 lg:pb-0"
          >
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                trackEvent("menu_category_select", { category: "all" });
              }}
              className={`shrink-0 border-b-2 pb-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] transition-colors ${
                selectedCategory === "all"
                  ? "border-espresso text-espresso"
                  : "border-transparent text-espresso/75 hover:text-espresso"
              }`}
            >
              All Chapters
            </button>
            {MENU_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(category.id);
                  trackEvent("menu_category_select", { category: category.id });
                }}
                className={`shrink-0 border-b-2 pb-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] transition-colors ${
                  selectedCategory === category.id
                    ? "border-espresso text-espresso"
                    : "border-transparent text-espresso/75 hover:text-espresso"
                }`}
              >
                {category.shortLabel}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <EditorialButton
              variant="outline-light"
              onClick={() => window.print()}
              className="!min-h-[38px] !px-4 !py-2"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print Menu</span>
            </EditorialButton>
          </div>
        </div>

        {/* Dietary Chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-espresso/10 pt-3">
          <span className="editorial-label mr-2 text-taupe-dark">Dietary:</span>
          {DIETARY_FILTERS.map((filter) => {
            const active = dietaryFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setDietaryFilter(filter)}
                className={`min-h-[32px] border px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.16em] transition-colors ${
                  active
                    ? "border-espresso bg-espresso text-cream"
                    : "border-espresso/20 text-espresso/75 hover:border-espresso"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Menu Note */}
      <div className="mt-8 flex flex-col justify-between gap-4 border border-espresso/14 bg-cream-muted/55 px-5 py-4 text-xs text-espresso/80 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-caramel-dark" aria-hidden="true" />
          <p>{MENU_CURRENCY_NOTE}</p>
        </div>
        <Link
          href="/coffee-journal/coffee-matcha-and-dessert-pairings"
          className="no-print inline-flex shrink-0 items-center gap-1.5 font-medium text-caramel-dark hover:text-espresso"
        >
          <span>Drink & pairing notes</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Menu Sections */}
      <div className="mt-14 space-y-20">
        {visibleCategories.map((category) => (
          <section
            key={category.id}
            id={category.id}
            aria-labelledby={`heading-${category.id}`}
            className="scroll-mt-44"
          >
            <div className="grid gap-6 border-b border-espresso/16 pb-6 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <p className="editorial-label text-caramel-dark">
                  Chapter {category.index}
                </p>
                <h2
                  id={`heading-${category.id}`}
                  className="mt-2 font-display-serif text-4xl font-light text-espresso sm:text-5xl"
                >
                  {category.label}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-espresso/75 md:col-span-5">
                {category.description}
              </p>
            </div>

            {category.items.length === 0 ? (
              <p className="py-10 text-sm italic text-taupe-dark">
                No items in {category.label} match the “{dietaryFilter}” filter
                right now.
              </p>
            ) : (
              <div className="mt-8 grid gap-x-10 gap-y-10 md:grid-cols-2">
                {category.items.map((item) => {
                  const formattedPrice = formatPrice(item);
                  return (
                    <article
                      key={item.id}
                      className="print-break-inside-avoid flex flex-col justify-between border-b border-espresso/12 pb-8"
                    >
                      <div>
                        {item.image ? (
                          <div className="no-print relative mb-5 aspect-[4/3] w-full overflow-hidden bg-cream-muted">
                            <Image
                              src={item.image}
                              alt={item.imageAlt || item.name}
                              fill
                              sizes="(max-width: 768px) 100vw, 45vw"
                              className="object-cover"
                            />
                          </div>
                        ) : null}

                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="font-display-serif text-2xl font-normal text-espresso sm:text-[1.9rem]">
                            {item.name}
                          </h3>
                          {formattedPrice ? (
                            <span className="shrink-0 font-sans text-sm font-medium tabular-nums text-espresso">
                              {formattedPrice}
                            </span>
                          ) : null}
                        </div>

                        <p className="mt-2.5 text-sm leading-relaxed text-espresso/80">
                          {item.description}
                        </p>

                        <p className="mt-3 text-xs text-caramel-dark">
                          Notes: {item.tastingNotes} · {item.servingNote}
                        </p>
                      </div>

                      <div className="mt-4 space-y-2.5">
                        <div className="flex flex-wrap gap-2">
                          {item.dietaryTags.map((tag) => (
                            <span
                              key={tag}
                              className="border border-espresso/18 px-2.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-espresso/75"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <p className="text-[11px] leading-relaxed text-taupe-dark">
                          Allergen note: {item.allergenNotice}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
