"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  BUSINESS_CONFIG,
  NAVIGATION_LINKS,
  SITE_CONFIG,
} from "@/lib/business-config";
import { trackEvent } from "@/lib/analytics";
import { OrchidMark } from "@/components/ui/OrchidMark";

export function Footer() {
  const year = 2026;
  const hasMaps = Boolean(BUSINESS_CONFIG.links.googleMapsUrl);
  const hasInsta = Boolean(BUSINESS_CONFIG.links.instagramUrl);
  const hasPhone =
    BUSINESS_CONFIG.contact.verified &&
    Boolean(BUSINESS_CONFIG.contact.phoneE164);
  const hasEmail =
    BUSINESS_CONFIG.contact.verified && Boolean(BUSINESS_CONFIG.contact.email);

  return (
    <footer className="dark-section bg-espresso-deep text-cream border-t border-cream/10">
      <div className="mx-auto max-w-[1440px] px-5 pt-20 pb-12 sm:px-8 lg:px-12 lg:pt-24">
        <div className="grid gap-12 border-b border-cream/12 pb-16 md:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5 lg:pr-12">
            <Link
              href="/"
              className="inline-flex items-center gap-3.5 text-cream"
            >
              <OrchidMark
                className="h-8 w-8"
                strokePrimary="#F5EFE5"
                strokeAccent="#BA7753"
              />
              <span className="font-display-serif text-2xl tracking-[0.2em] uppercase">
                {SITE_CONFIG.brandName}
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/78">
              {SITE_CONFIG.positioning} Thoughtfully brewed single-origin
              coffee, ceremonial matcha, seasonal plates, and a warm room made
              for slowing down.
            </p>
            <p className="mt-6 editorial-label text-taupe">
              {BUSINESS_CONFIG.address.state}, {BUSINESS_CONFIG.address.country}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <p className="editorial-label text-caramel">Explore</p>
            <ul className="mt-5 space-y-3 text-sm text-cream/82">
              <li>
                <Link
                  href="/"
                  className="editorial-link transition-colors hover:text-cream"
                >
                  Home
                </Link>
              </li>
              {NAVIGATION_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="editorial-link transition-colors hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/privacy"
                  className="editorial-link transition-colors hover:text-cream"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="md:col-span-2">
            <p className="editorial-label text-caramel">Hours</p>
            <div className="mt-5 space-y-2.5 text-sm text-cream/80">
              {BUSINESS_CONFIG.hours.verified ? (
                BUSINESS_CONFIG.hours.schedule.map((rule) => (
                  <p key={rule.day} className="flex justify-between gap-3">
                    <span className="text-cream/68">{rule.label.slice(0, 3)}</span>
                    <span>
                      {rule.opens && rule.closes
                        ? `${rule.opens}–${rule.closes}`
                        : "Closed"}
                    </span>
                  </p>
                ))
              ) : (
                <>
                  <p>{BUSINESS_CONFIG.hours.summaryPlaceholder}</p>
                  <Link
                    href="/visit#hours"
                    className="editorial-link mt-2 text-xs uppercase tracking-[0.18em] text-caramel hover:text-cream"
                  >
                    Visit & schedule
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-3">
            <p className="editorial-label text-caramel">Visit & Contact</p>
            <div className="mt-5 space-y-3 text-sm text-cream/80">
              <address className="not-italic leading-relaxed">
                <span className="block">
                  {BUSINESS_CONFIG.address.displayLine1}
                </span>
                <span className="block text-cream/70">
                  {BUSINESS_CONFIG.address.displayLine2}
                </span>
              </address>

              <div className="space-y-1.5 pt-1">
                {hasPhone ? (
                  <a
                    href={`tel:${BUSINESS_CONFIG.contact.phoneE164}`}
                    onClick={() => trackEvent("phone_click", { source: "footer" })}
                    className="editorial-link block w-fit text-cream hover:text-caramel"
                  >
                    {BUSINESS_CONFIG.contact.phoneDisplay}
                  </a>
                ) : null}

                {hasEmail ? (
                  <a
                    href={`mailto:${BUSINESS_CONFIG.contact.email}`}
                    onClick={() => trackEvent("email_click", { source: "footer" })}
                    className="editorial-link block w-fit text-cream hover:text-caramel"
                  >
                    {BUSINESS_CONFIG.contact.emailDisplay}
                  </a>
                ) : null}

                {!hasPhone && !hasEmail ? (
                  <Link
                    href="/visit#enquire"
                    className="editorial-link block w-fit text-xs uppercase tracking-[0.18em] text-caramel hover:text-cream"
                  >
                    Send a visit enquiry
                  </Link>
                ) : null}
              </div>

              {(hasMaps || hasInsta) ? (
                <div className="flex flex-wrap items-center gap-5 pt-3">
                  {hasMaps ? (
                    <a
                      href={BUSINESS_CONFIG.links.googleMapsUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("directions_click", { source: "footer" })
                      }
                      className="editorial-link text-xs uppercase tracking-[0.18em] text-cream hover:text-caramel"
                    >
                      Google Maps
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : null}

                  {hasInsta ? (
                    <a
                      href={BUSINESS_CONFIG.links.instagramUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link text-xs uppercase tracking-[0.18em] text-cream hover:text-caramel"
                    >
                      Instagram
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-xs text-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p className="sm:text-right">
            Specialty coffee, ceremonial matcha, baked goods & seasonal plates.
          </p>
        </div>
      </div>
    </footer>
  );
}
