import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Clock,
  Info,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  BUSINESS_CONFIG,
  LOCAL_FAQS,
} from "@/lib/business-config";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildCafeLocalBusinessSchema,
  serializeJsonLd,
} from "@/lib/schema";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Visit Us — Location, Hours, Directions & Enquiries",
  description:
    "Plan your visit to EMBER & ORCHID. Find location details, opening hours status, accessibility notes, local FAQs, and submit a visit enquiry request.",
  path: "/visit",
  image: "/images/gallery-counter.jpg",
  imageAlt: "EMBER & ORCHID architectural travertine coffee counter",
});

export default function VisitPage() {
  const cafeJsonLd = serializeJsonLd(buildCafeLocalBusinessSchema());
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Visit", path: "/visit" },
    ])
  );

  const hasMapsUrl = Boolean(BUSINESS_CONFIG.links.googleMapsUrl);
  const hasEmbedUrl = Boolean(BUSINESS_CONFIG.links.googleMapsEmbedUrl);
  const hasPhone =
    BUSINESS_CONFIG.contact.verified &&
    Boolean(BUSINESS_CONFIG.contact.phoneE164);
  const hasEmail =
    BUSINESS_CONFIG.contact.verified && Boolean(BUSINESS_CONFIG.contact.email);

  return (
    <div className="bg-cream pt-28 pb-24 text-espresso md:pt-36 md:pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: cafeJsonLd }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />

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
            Visit
          </span>
        </nav>

        <header className="mt-8 grid gap-8 border-b border-espresso/14 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="editorial-label text-caramel-dark">
              Visit & Enquiries
            </p>
            <h1
              style={{ fontSize: "var(--type-display)" }}
              className="mt-4 font-display-serif font-light leading-[1.01] tracking-[-0.02em]"
            >
              Your little corner{" "}
              <em className="italic font-normal">is waiting.</em>
            </h1>
          </div>
          <p className="text-base leading-relaxed text-espresso/78 lg:col-span-4">
            Directions, verified hours status, accessibility guidance, and a
            simple request form for visits or small gatherings.
          </p>
        </header>

        {/* Details + Map */}
        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-10 lg:col-span-5">
            {/* Address */}
            <div className="flex items-start gap-4 border-b border-espresso/14 pb-7">
              <MapPin
                className="mt-1 h-4 w-4 shrink-0 text-caramel-dark"
                aria-hidden="true"
              />
              <div>
                <h2 className="editorial-label text-taupe-dark">Address</h2>
                <address className="mt-2 not-italic text-base leading-relaxed text-espresso">
                  <span className="block">
                    {BUSINESS_CONFIG.address.displayLine1}
                  </span>
                  <span className="block text-espresso/75">
                    {BUSINESS_CONFIG.address.displayLine2}
                  </span>
                </address>
                {hasMapsUrl ? (
                  <a
                    href={BUSINESS_CONFIG.links.googleMapsUrl!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link mt-4 text-xs uppercase tracking-[0.2em] text-caramel-dark hover:text-espresso"
                  >
                    Open in Google Maps
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <p className="mt-3 text-xs text-taupe-dark">
                    Add verified Google Maps URL in{" "}
                    <span className="font-medium">lib/business-config.ts</span>.
                  </p>
                )}
              </div>
            </div>

            {/* Hours Table */}
            <div id="hours" className="scroll-mt-32 border-b border-espresso/14 pb-7">
              <div className="flex items-center gap-3">
                <Clock
                  className="h-4 w-4 shrink-0 text-caramel-dark"
                  aria-hidden="true"
                />
                <h2 className="editorial-label text-taupe-dark">
                  Opening Hours
                </h2>
              </div>
              {!BUSINESS_CONFIG.hours.verified ? (
                <p className="mt-3 flex items-start gap-2 text-xs text-caramel-dark">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    Hours are pending confirmation. Update{" "}
                    <code>hours.verified = true</code> and schedule times in{" "}
                    <code>lib/business-config.ts</code> to enable live open/closed
                    indicators.
                  </span>
                </p>
              ) : null}
              <dl className="mt-4 divide-y divide-espresso/10 text-sm">
                {BUSINESS_CONFIG.hours.schedule.map((rule) => (
                  <div
                    key={rule.day}
                    className="flex items-center justify-between py-2.5"
                  >
                    <dt className="text-espresso">{rule.label}</dt>
                    <dd className="text-espresso/75 tabular-nums">
                      {BUSINESS_CONFIG.hours.verified &&
                      rule.opens &&
                      rule.closes
                        ? `${rule.opens} – ${rule.closes}`
                        : rule.note || "Pending confirmation"}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Direct Contact */}
            <div className="space-y-4">
              <h2 className="editorial-label text-taupe-dark">Direct Contact</h2>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-caramel-dark" aria-hidden="true" />
                {hasPhone ? (
                  <a
                    href={`tel:${BUSINESS_CONFIG.contact.phoneE164}`}
                    className="editorial-link text-espresso hover:text-caramel-dark"
                  >
                    {BUSINESS_CONFIG.contact.phoneDisplay}
                  </a>
                ) : (
                  <span className="text-espresso/75">
                    {BUSINESS_CONFIG.contact.phoneDisplay}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-caramel-dark" aria-hidden="true" />
                {hasEmail ? (
                  <a
                    href={`mailto:${BUSINESS_CONFIG.contact.email}`}
                    className="editorial-link text-espresso hover:text-caramel-dark"
                  >
                    {BUSINESS_CONFIG.contact.emailDisplay}
                  </a>
                ) : (
                  <span className="text-espresso/75">
                    {BUSINESS_CONFIG.contact.emailDisplay}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Map & Notes Column */}
          <div className="space-y-8 lg:col-span-7">
            {hasEmbedUrl ? (
              <div className="aspect-[16/10] w-full overflow-hidden border border-espresso/16 bg-cream-muted">
                <iframe
                  src={BUSINESS_CONFIG.links.googleMapsEmbedUrl!}
                  title="Ember & Orchid location map"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            ) : (
              <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center border border-dashed border-espresso/30 bg-cream-muted/55 p-8 text-center">
                <MapPin className="h-7 w-7 text-caramel-dark" aria-hidden="true" />
                <p className="mt-4 editorial-label text-caramel-dark">
                  Google Maps Integration Slot
                </p>
                <p className="mt-2 max-w-md font-display-serif text-2xl text-espresso">
                  Interactive map activates once verified coordinates are supplied
                </p>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-espresso/72">
                  Set <code>links.googleMapsEmbedUrl</code> and{" "}
                  <code>links.googleMapsUrl</code> in{" "}
                  <code>lib/business-config.ts</code>. No fabricated map pin or
                  coordinates are displayed.
                </p>
              </div>
            )}

            <div className="grid gap-6 sm:grid-cols-3">
              <div className="border-t border-espresso/16 pt-4">
                <h3 className="editorial-label text-espresso">Parking & Transit</h3>
                <p className="mt-2 text-xs leading-relaxed text-espresso/75">
                  {BUSINESS_CONFIG.visitNotes.parking}
                </p>
              </div>
              <div className="border-t border-espresso/16 pt-4">
                <h3 className="editorial-label text-espresso">Accessibility</h3>
                <p className="mt-2 text-xs leading-relaxed text-espresso/75">
                  {BUSINESS_CONFIG.visitNotes.accessibility}
                </p>
              </div>
              <div className="border-t border-espresso/16 pt-4">
                <h3 className="editorial-label text-espresso">Seating Policy</h3>
                <p className="mt-2 text-xs leading-relaxed text-espresso/75">
                  {BUSINESS_CONFIG.visitNotes.seating}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Enquiry Form Section */}
        <section
          id="enquire"
          aria-labelledby="enquire-heading"
          className="mt-24 scroll-mt-28 grid gap-12 border-t border-espresso/14 pt-20 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <p className="editorial-label text-caramel-dark">
              Request, not booking
            </p>
            <h2
              id="enquire-heading"
              style={{ fontSize: "var(--type-h2)" }}
              className="mt-4 font-display-serif font-light leading-[1.05]"
            >
              Planning a <em className="italic font-normal">visit?</em>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-espresso/78">
              Share your preferred date, time, party size, and any seating or
              dietary notes. Because no live booking engine is connected yet,
              submitting sends a request only and does not confirm a table.
            </p>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
        </section>

        {/* Local FAQs */}
        <section
          aria-labelledby="faq-heading"
          className="mt-24 border-t border-espresso/14 pt-20"
        >
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="editorial-label text-caramel-dark">Good to know</p>
              <h2
                id="faq-heading"
                style={{ fontSize: "var(--type-h2)" }}
                className="mt-3 font-display-serif font-light"
              >
                Frequently asked.
              </h2>
            </div>
            <div className="divide-y divide-espresso/14 border-y border-espresso/14 lg:col-span-8">
              {LOCAL_FAQS.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display-serif text-2xl text-espresso marker:hidden">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-caramel-dark transition-transform duration-300 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-espresso/78">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
