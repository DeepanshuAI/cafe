import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildMenuSchema,
  serializeJsonLd,
} from "@/lib/schema";
import { FullMenuClient } from "@/components/menu/FullMenuClient";
import { EditorialLinkButton } from "@/components/ui/EditorialButton";

export const metadata: Metadata = buildPageMetadata({
  title: "Menu — Coffee, Matcha, Pastries & All-Day Plates",
  description:
    "Browse the EMBER & ORCHID sample menu: single-origin espresso, ceremonial matcha, signature drinks, breakfast viennoiserie, desserts, and sourdough tartines.",
  path: "/menu",
  image: "/images/menu-espresso.jpg",
  imageAlt: "House double espresso with velvety crema on travertine stone",
});

export default function MenuPage() {
  const menuJsonLd = serializeJsonLd(buildMenuSchema());
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Menu", path: "/menu" },
    ])
  );

  return (
    <div className="bg-cream pt-28 pb-24 text-espresso md:pt-36 md:pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: menuJsonLd }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <nav
          aria-label="Breadcrumb"
          className="no-print flex items-center gap-2 text-xs text-taupe-dark"
        >
          <Link href="/" className="hover:text-espresso">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span aria-current="page" className="text-espresso">
            Menu
          </span>
        </nav>

        <header className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="editorial-label text-caramel-dark">
              EMBER & ORCHID · Kitchen & Bar
            </p>
            <h1
              style={{ fontSize: "var(--type-display)" }}
              className="mt-4 font-display-serif font-light leading-[1.01] tracking-[-0.02em]"
            >
              The <em className="italic font-normal">Menu.</em>
            </h1>
          </div>
          <p className="text-base leading-relaxed text-espresso/78 lg:col-span-4">
            A calm, seasonal selection composed around clear espresso, botanical
            pours, warm pastry lamination, and savoury plates made to share.
          </p>
        </header>

        <Suspense
          fallback={
            <div className="mt-14 border-t border-espresso/14 py-12 text-sm text-taupe-dark">
              Loading menu categories…
            </div>
          }
        >
          <FullMenuClient />
        </Suspense>

        <div className="no-print mt-20 flex flex-col items-start justify-between gap-6 border-t border-espresso/16 pt-12 sm:flex-row sm:items-center">
          <div>
            <p className="editorial-label text-caramel-dark">Plan a table</p>
            <p className="mt-1.5 font-display-serif text-3xl text-espresso">
              See something you’d like to linger over?
            </p>
          </div>
          <EditorialLinkButton
            href="/visit#enquire"
            variant="primary-light"
            withArrow
          >
            Plan Your Visit
          </EditorialLinkButton>
        </div>
      </div>
    </div>
  );
}
