"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Clock, Copy, MapPin, Phone } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/business-config";
import { trackEvent } from "@/lib/analytics";
import { EditorialLinkButton } from "@/components/ui/EditorialButton";
import { OrchidMark } from "@/components/ui/OrchidMark";
import { Reveal } from "@/components/ui/Reveal";

export function LocationSection() {
  const [plateMode, setPlateMode] = useState<"map" | "exterior">("map");
  const [copied, setCopied] = useState(false);

  const hasVerifiedAddress = BUSINESS_CONFIG.address.verified;
  const hasMapsUrl = Boolean(BUSINESS_CONFIG.links.googleMapsUrl);
  const hasEmbedUrl = Boolean(BUSINESS_CONFIG.links.googleMapsEmbedUrl);
  const hasPhone =
    BUSINESS_CONFIG.contact.verified &&
    Boolean(BUSINESS_CONFIG.contact.phoneE164);

  const fullAddressText = hasVerifiedAddress
    ? [
        BUSINESS_CONFIG.address.street,
        BUSINESS_CONFIG.address.neighbourhood,
        BUSINESS_CONFIG.address.city,
        BUSINESS_CONFIG.address.state,
        BUSINESS_CONFIG.address.postalCode,
      ]
        .filter(Boolean)
        .join(", ")
    : "";

  const handleCopyAddress = async () => {
    if (!fullAddressText) return;
    try {
      await navigator.clipboard.writeText(fullAddressText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be blocked in restricted contexts.
    }
  };

  return (
    <section
      id="visit"
      aria-labelledby="location-heading"
      className="bg-cream-muted py-24 text-espresso md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Information Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="editorial-label text-caramel-dark">
                09 — Location & Visit
              </p>
              <h2
                id="location-heading"
                style={{ fontSize: "var(--type-display)" }}
                className="mt-4 font-display-serif font-light leading-[1.02] tracking-[-0.02em]"
              >
                Your little corner{" "}
                <em className="italic font-normal">is waiting.</em>
              </h2>
            </Reveal>

            <Reveal
              delay={0.1}
              className="mt-9 divide-y divide-espresso/14 border-y border-espresso/14 text-sm"
            >
              {/* Address */}
              <div className="flex items-start gap-4 py-5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-caramel-dark"
                  aria-hidden="true"
                />
                <div className="flex-1">
                  <p className="editorial-label text-taupe-dark">Address</p>
                  <address className="mt-1.5 not-italic leading-relaxed text-espresso">
                    <span className="block">
                      {BUSINESS_CONFIG.address.displayLine1}
                    </span>
                    <span className="block text-espresso/75">
                      {BUSINESS_CONFIG.address.displayLine2}
                    </span>
                  </address>
                  {hasVerifiedAddress ? (
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-caramel-dark hover:text-espresso"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy address
                        </>
                      )}
                    </button>
                  ) : null}
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 py-5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-caramel-dark"
                  aria-hidden="true"
                />
                <div>
                  <p className="editorial-label text-taupe-dark">
                    Opening Hours
                  </p>
                  {BUSINESS_CONFIG.hours.verified ? (
                    <p className="mt-1.5 text-espresso/85">
                      {BUSINESS_CONFIG.hours.summaryPlaceholder} ·{" "}
                      <Link
                        href="/visit#hours"
                        className="underline decoration-caramel-dark/50 underline-offset-4 hover:text-caramel-dark"
                      >
                        Full schedule
                      </Link>
                    </p>
                  ) : (
                    <p className="mt-1.5 text-espresso/75">
                      {BUSINESS_CONFIG.hours.summaryPlaceholder}
                    </p>
                  )}
                </div>
              </div>

              {/* Contact */}
              <div className="flex items-start gap-4 py-5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-caramel-dark"
                  aria-hidden="true"
                />
                <div>
                  <p className="editorial-label text-taupe-dark">Contact</p>
                  {hasPhone ? (
                    <a
                      href={`tel:${BUSINESS_CONFIG.contact.phoneE164}`}
                      onClick={() =>
                        trackEvent("phone_click", { source: "home_location" })
                      }
                      className="editorial-link mt-1.5 text-espresso hover:text-caramel-dark"
                    >
                      {BUSINESS_CONFIG.contact.phoneDisplay}
                    </a>
                  ) : (
                    <p className="mt-1.5 text-espresso/75">
                      {BUSINESS_CONFIG.contact.phoneDisplay}
                    </p>
                  )}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18} className="mt-9 flex flex-col gap-3.5 sm:flex-row">
              {hasMapsUrl ? (
                <a
                  href={BUSINESS_CONFIG.links.googleMapsUrl!}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("directions_click", { source: "home_location" })
                  }
                  className="group inline-flex min-h-[46px] items-center justify-center gap-2.5 bg-espresso px-7 py-3.5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-cream transition-colors hover:bg-caramel-dark"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <EditorialLinkButton href="/visit" variant="primary-light" withArrow>
                  Visit Details & Hours
                </EditorialLinkButton>
              )}

              <EditorialLinkButton href="/visit#enquire" variant="outline-light">
                Plan Your Visit
              </EditorialLinkButton>
            </Reveal>

            <p className="mt-5 text-xs text-taupe-dark">
              {BUSINESS_CONFIG.visitNotes.reservations}
            </p>
            {!hasVerifiedAddress ? (
              <p className="mt-3 text-xs leading-relaxed text-espresso/75">
                Primary service area:{" "}
                <strong className="font-medium text-espresso">
                  {BUSINESS_CONFIG.address.targetArea}, {BUSINESS_CONFIG.address.state}
                </strong>
                . Exact street number, phone line, and hours will appear here once
                owner-verified in site settings.
              </p>
            ) : null}
          </div>

          {/* Map / Storefront Preview Plate */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="mb-3 flex items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Location preview view"
                className="inline-flex border border-espresso/18 bg-cream/60 p-1"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={plateMode === "map"}
                  onClick={() => setPlateMode("map")}
                  className={`px-4 py-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.18em] transition-colors ${
                    plateMode === "map"
                      ? "bg-espresso text-cream"
                      : "text-espresso/75 hover:text-espresso"
                  }`}
                >
                  Map View
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={plateMode === "exterior"}
                  onClick={() => setPlateMode("exterior")}
                  className={`px-4 py-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.18em] transition-colors ${
                    plateMode === "exterior"
                      ? "bg-espresso text-cream"
                      : "text-espresso/75 hover:text-espresso"
                  }`}
                >
                  Storefront
                </button>
              </div>
              <span className="editorial-label hidden text-taupe-dark sm:inline">
                {hasVerifiedAddress
                  ? `${BUSINESS_CONFIG.address.city}, ${BUSINESS_CONFIG.address.state}`
                  : "Haryana, India"}
              </span>
            </div>

            {plateMode === "map" ? (
              hasEmbedUrl ? (
                <div className="aspect-[16/10] w-full overflow-hidden border border-espresso/15 bg-cream">
                  <iframe
                    src={BUSINESS_CONFIG.links.googleMapsEmbedUrl!}
                    title="Ember & Orchid café location map"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
              ) : (
                <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden border border-espresso/16 bg-cream p-8 text-center">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 800 500"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                  >
                    <g stroke="#B8A99A" strokeWidth="1" fill="none">
                      <line x1="0" y1="110" x2="800" y2="110" />
                      <line x1="0" y1="220" x2="800" y2="220" />
                      <line x1="0" y1="360" x2="800" y2="360" />
                      <line x1="150" y1="0" x2="150" y2="500" />
                      <line x1="340" y1="0" x2="340" y2="500" />
                      <line x1="560" y1="0" x2="560" y2="500" />
                      <path
                        d="M90 500 Q 320 260 720 40"
                        stroke="#BA7753"
                        strokeWidth="1.2"
                        strokeDasharray="5 6"
                      />
                      <circle
                        cx="400"
                        cy="250"
                        r="68"
                        stroke="#838675"
                        strokeDasharray="4 4"
                      />
                      <circle cx="400" cy="250" r="126" stroke="#D9CEC0" />
                    </g>
                  </svg>

                  <div className="relative z-10 flex max-w-md flex-col items-center border border-espresso/12 bg-cream/92 px-7 py-6">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-espresso text-cream">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="mt-4 editorial-label text-caramel-dark">
                      {hasMapsUrl ? "Directions & Location" : "Directions & Map"}
                    </p>
                    <p className="mt-2 font-display-serif text-2xl text-espresso">
                      {hasVerifiedAddress
                        ? `${BUSINESS_CONFIG.address.neighbourhood ? `${BUSINESS_CONFIG.address.neighbourhood}, ` : ""}${BUSINESS_CONFIG.address.city}`
                        : "Model Town area · Rewari, Haryana"}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-espresso/75">
                      {hasMapsUrl
                        ? `${BUSINESS_CONFIG.address.displayLine1}, ${BUSINESS_CONFIG.address.displayLine2}`
                        : "Exact street address and Google Maps directions near Model Town, Rewari are pending owner verification."}
                    </p>
                    {hasMapsUrl ? (
                      <a
                        href={BUSINESS_CONFIG.links.googleMapsUrl!}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent("directions_click", {
                            source: "home_map_card",
                          })
                        }
                        className="mt-4 inline-flex items-center gap-1.5 bg-espresso px-5 py-2.5 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-cream transition-colors hover:bg-caramel-dark"
                      >
                        <span>Open in Google Maps</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              )
            ) : (
              <div className="flex aspect-[16/10] w-full flex-col items-center justify-center border border-dashed border-espresso/30 bg-cream p-8 text-center">
                <OrchidMark
                  className="h-11 w-11"
                  strokePrimary="#241A16"
                  strokeAccent="#8E4F2F"
                />
                <p className="mt-4 editorial-label text-caramel-dark">
                  Café Exterior
                </p>
                <p className="mt-2 max-w-md font-display-serif text-2xl text-espresso">
                  Storefront photography will be published upon opening
                </p>
                <p className="mt-2 max-w-sm text-xs leading-relaxed text-espresso/75">
                  Check the Visit page for opening announcements, accessibility
                  notes, and visit enquiries.
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
