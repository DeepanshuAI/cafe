"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, X } from "lucide-react";
import {
  formatPrice,
  MENU_CATEGORIES,
  MENU_CURRENCY_NOTE,
  MENU_ITEMS,
  type MenuCategoryId,
  type MenuItem,
} from "@/lib/menu-data";
import { trackEvent } from "@/lib/analytics";
import { EditorialLinkButton } from "@/components/ui/EditorialButton";
import { OrchidMark } from "@/components/ui/OrchidMark";
import { Reveal } from "@/components/ui/Reveal";

const CATEGORY_PLATE_STYLES: Record<
  MenuCategoryId,
  { bg: string; label: string; note: string }
> = {
  coffee: {
    bg: "bg-espresso text-cream",
    label: "Single Origin · Dialed Daily",
    note: "Espresso & slow hand pours",
  },
  "matcha-tea": {
    bg: "bg-sage-dark text-cream",
    label: "First-Harvest Botanical",
    note: "Whisked ceremonial matcha & oolong infusions",
  },
  "signature-drinks": {
    bg: "bg-charcoal text-cream",
    label: "House Botanical Pours",
    note: "Cold-steeped concentrates & sparkling infusions",
  },
  breakfast: {
    bg: "bg-cream-muted text-espresso",
    label: "Morning Bakehouse",
    note: "Laminated viennoiserie & sourdough plates",
  },
  desserts: {
    bg: "bg-espresso-deep text-cream",
    label: "Evening Sweets",
    note: "Dark cocoa torte, burnt cheesecake & affogato",
  },
  "all-day-bites": {
    bg: "bg-taupe/28 text-espresso",
    label: "Warm Sourdough & Kitchen",
    note: "Savoury tartines & small shared plates",
  },
};

export function MenuShowcase() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("coffee");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const dialogCloseRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const currentCategory =
    MENU_CATEGORIES.find((c) => c.id === activeCategory) || MENU_CATEGORIES[0];
  const categoryItems = MENU_ITEMS.filter(
    (item) => item.category === activeCategory
  );
  const featuredItem =
    categoryItems.find((item) => item.featuredOnHome) || categoryItems[0];
  const plateStyle = CATEGORY_PLATE_STYLES[activeCategory];
  const featuredPrice = formatPrice(featuredItem);

  useEffect(() => {
    if (!selectedItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogCloseRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItem(null);
        lastTriggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedItem]);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex =
      (index + direction + MENU_CATEGORIES.length) % MENU_CATEGORIES.length;
    setActiveCategory(MENU_CATEGORIES[nextIndex].id);
  };

  return (
    <section
      id="signature-menu"
      aria-labelledby="signature-menu-heading"
      className="bg-cream py-24 text-espresso md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="grid gap-8 border-b border-espresso/14 pb-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="editorial-label text-caramel-dark">
              04 — Signature Menu
            </p>
            <h2
              id="signature-menu-heading"
              style={{ fontSize: "var(--type-display)" }}
              className="mt-4 font-display-serif font-light leading-[1.02] tracking-[-0.02em]"
            >
              Made to be <em className="italic font-normal">remembered.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 lg:pl-8">
            <p className="text-base leading-relaxed text-espresso/80">
              Specialty coffee, ceremonial matcha, breakfast viennoiserie, and
              desserts in Rewari—open any chapter below to inspect tasting
              notes and allergen disclosures.
            </p>
            <p className="mt-3 text-xs text-taupe-dark">
              {MENU_CURRENCY_NOTE}
            </p>
          </Reveal>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="no-scrollbar mt-10 flex gap-6 overflow-x-auto border-b border-espresso/12 pb-px sm:gap-9"
        >
          {MENU_CATEGORIES.map((category, idx) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                id={`tab-${category.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${category.id}`}
                onClick={() => {
                  setActiveCategory(category.id);
                  trackEvent("menu_category_select", {
                    category: category.id,
                    source: "home",
                  });
                }}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative shrink-0 border-b-2 pb-4 text-left transition-colors duration-300 ${
                  isActive
                    ? "border-espresso text-espresso"
                    : "border-transparent text-espresso/75 hover:text-espresso"
                }`}
              >
                <span className="mr-2 font-sans text-[10px] tracking-[0.18em] text-caramel-dark">
                  {category.index}
                </span>
                <span className="font-sans text-xs font-medium uppercase tracking-[0.18em]">
                  {category.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tab Panel */}
        <div
          role="tabpanel"
          id={`panel-${activeCategory}`}
          aria-labelledby={`tab-${activeCategory}`}
          className="mt-12"
        >
          <div
            key={activeCategory}
            className="eo-panel-in grid gap-10 lg:grid-cols-12 lg:gap-12"
          >
            {/* Featured Visual Plate */}
            <div className="lg:col-span-5">
              {featuredItem?.image ? (
                <button
                  type="button"
                  data-cursor="Inspect"
                  onClick={(e) => {
                    lastTriggerRef.current = e.currentTarget;
                    setSelectedItem(featuredItem);
                  }}
                  className="group relative block w-full overflow-hidden text-left"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-cream-muted">
                    <Image
                      src={featuredItem.image}
                      alt={featuredItem.imageAlt || featuredItem.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-espresso/15 pb-3">
                    <div>
                      <p className="editorial-label text-caramel-dark">
                        Featured pour
                      </p>
                      <p className="mt-1 font-display-serif text-2xl text-espresso">
                        {featuredItem.name}
                      </p>
                    </div>
                    {featuredPrice ? (
                      <span className="font-sans text-sm font-medium text-espresso">
                        {featuredPrice}
                      </span>
                    ) : null}
                  </div>
                </button>
              ) : (
                <button
                  type="button"
                  data-cursor="Details"
                  onClick={(e) => {
                    lastTriggerRef.current = e.currentTarget;
                    setSelectedItem(featuredItem);
                  }}
                  className={`group flex aspect-[3/4] w-full flex-col justify-between p-8 text-left transition-transform duration-500 sm:p-10 ${plateStyle.bg}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="editorial-label opacity-80">
                      {currentCategory.index} · {plateStyle.label}
                    </span>
                    <OrchidMark
                      className="h-8 w-8 opacity-80 transition-transform duration-500 group-hover:rotate-6"
                      strokePrimary="currentColor"
                      strokeAccent="#BA7753"
                    />
                  </div>

                  <div>
                    <p className="font-display-serif text-3xl leading-tight sm:text-4xl">
                      {featuredItem.name}
                    </p>
                    <p className="mt-4 max-w-xs text-sm leading-relaxed opacity-85">
                      {featuredItem.tastingNotes}
                    </p>
                    <div className="mt-7 flex items-center justify-between border-t border-current/20 pt-4">
                      {featuredPrice ? (
                        <span className="font-sans text-sm font-medium">
                          {featuredPrice}
                        </span>
                      ) : (
                        <span className="font-sans text-xs uppercase tracking-[0.16em] opacity-80">
                          {featuredItem.servingNote}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em]">
                        View notes
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] tracking-[0.04em] opacity-75">
                    {plateStyle.note}
                  </p>
                </button>
              )}
            </div>

            {/* Editorial Item Rows */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="max-w-xl text-base leading-relaxed text-espresso/75">
                  {currentCategory.description}
                </p>

                <div className="mt-8 divide-y divide-espresso/14 border-t border-b border-espresso/14">
                  {categoryItems.map((item) => {
                    const price = formatPrice(item);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={(e) => {
                          lastTriggerRef.current = e.currentTarget;
                          setSelectedItem(item);
                        }}
                        className="group flex w-full flex-col gap-3 py-7 text-left transition-colors duration-300 hover:bg-cream-muted/55 sm:px-3"
                      >
                        <div className="flex items-baseline justify-between gap-4">
                          <div className="flex flex-wrap items-baseline gap-3">
                            <h3 className="font-display-serif text-2xl font-normal text-espresso transition-colors group-hover:text-caramel-dark sm:text-[1.85rem]">
                              {item.name}
                            </h3>
                            {item.verifiedBestseller ? (
                              <span className="editorial-label border border-caramel-dark/35 px-2 py-0.5 text-[10px] text-caramel-dark">
                                Bestseller
                              </span>
                            ) : null}
                          </div>
                          {price ? (
                            <span className="shrink-0 font-sans text-sm font-medium tabular-nums text-espresso">
                              {price}
                            </span>
                          ) : null}
                        </div>

                        <p className="max-w-2xl text-sm leading-relaxed text-espresso/75">
                          {item.description}
                        </p>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <div className="flex flex-wrap items-center gap-2">
                            {item.dietaryTags.map((tag) => (
                              <span
                                key={tag}
                                className="border border-espresso/18 px-2.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-espresso/75"
                              >
                                {tag}
                              </span>
                            ))}
                            <span className="ml-1 text-[11px] text-taupe-dark">
                              {item.tastingNotes}
                            </span>
                          </div>
                          <span className="inline-flex items-center gap-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-espresso/70 transition-colors group-hover:text-caramel-dark">
                            Details
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-10 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                <Link
                  href="/coffee-journal/cappuccino-vs-latte-vs-flat-white"
                  className="inline-flex items-center gap-2 text-xs text-caramel-dark hover:text-espresso"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Read our espresso, cold brew & pairing guides</span>
                </Link>
                <EditorialLinkButton
                  href={`/menu?category=${activeCategory}`}
                  variant="primary-light"
                  withArrow
                >
                  View Full Menu
                </EditorialLinkButton>
              </div>
            </div>
          </div>
        </div>

        {/* Always-crawlable overview of all 6 menu chapters */}
        <div className="mt-16 border-t border-espresso/14 pt-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="editorial-label text-caramel-dark">
              Complete Kitchen & Espresso Index
            </p>
            <Link
              href="/menu"
              className="editorial-link text-xs uppercase tracking-[0.18em] text-espresso hover:text-caramel-dark"
            >
              Open Full Menu <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MENU_CATEGORIES.map((category) => (
              <Link
                key={category.id}
                href={`/menu?category=${category.id}`}
                className="group border border-espresso/12 bg-cream-muted/30 p-5 transition-colors hover:border-espresso"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="editorial-label text-caramel-dark">
                    {category.index} · {category.label}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-espresso/65 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-espresso/75">
                  {category.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Item Detail Modal */}
      {selectedItem ? (
        <div
          onClick={() => {
            setSelectedItem(null);
            lastTriggerRef.current?.focus();
          }}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-espresso/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="menu-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="eo-panel-in relative max-h-[90svh] w-full max-w-xl overflow-y-auto bg-cream p-7 text-espresso shadow-2xl sm:p-10"
          >
            <button
              ref={dialogCloseRef}
              type="button"
              onClick={() => {
                setSelectedItem(null);
                lastTriggerRef.current?.focus();
              }}
              aria-label="Close item details"
              className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center border border-espresso/20 text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-cream"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <p className="editorial-label text-caramel-dark">
              Tasting & Allergen Notes
            </p>
            <h3
              id="menu-modal-title"
              className="mt-3 pr-10 font-display-serif text-3xl leading-tight sm:text-4xl"
            >
              {selectedItem.name}
            </h3>

            <div className="mt-5 flex items-baseline justify-between border-y border-espresso/14 py-3.5 text-sm">
              <span className="text-espresso/75">{selectedItem.servingNote}</span>
              {formatPrice(selectedItem) ? (
                <span className="font-medium tabular-nums">
                  {formatPrice(selectedItem)}
                </span>
              ) : null}
            </div>

            <p className="mt-6 text-base leading-relaxed text-espresso/85">
              {selectedItem.description}
            </p>

            <dl className="mt-6 space-y-4 border-t border-espresso/14 pt-5 text-sm">
              <div>
                <dt className="editorial-label text-taupe-dark">
                  Tasting profile
                </dt>
                <dd className="mt-1 text-espresso">
                  {selectedItem.tastingNotes}
                </dd>
              </div>
              <div>
                <dt className="editorial-label text-taupe-dark">
                  Dietary markers
                </dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {selectedItem.dietaryTags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-espresso/22 px-2.5 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.14em]"
                    >
                      {tag}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="editorial-label text-taupe-dark">
                  Allergen notice
                </dt>
                <dd className="mt-1 text-espresso/75">
                  {selectedItem.allergenNotice}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-4">
              <EditorialLinkButton href="/menu" variant="primary-light" withArrow>
                See Full Menu
              </EditorialLinkButton>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
