import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BUSINESS_CONFIG, SITE_CONFIG } from "@/lib/business-config";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, serializeJsonLd } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How EMBER & ORCHID handles enquiry form submissions, cookies, and visitor privacy.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Privacy Policy", path: "/privacy" },
    ])
  );

  return (
    <div className="bg-cream pt-28 pb-24 text-espresso md:pt-36 md:pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />

      <article className="mx-auto max-w-3xl px-5 sm:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-taupe-dark"
        >
          <Link href="/" className="hover:text-espresso">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span aria-current="page" className="text-espresso">
            Privacy Policy
          </span>
        </nav>

        <header className="mt-8 border-b border-espresso/14 pb-8">
          <p className="editorial-label text-caramel-dark">Legal · Template</p>
          <h1
            style={{ fontSize: "var(--type-display)" }}
            className="mt-3 font-display-serif font-light leading-tight"
          >
            Privacy Policy
          </h1>
          <p className="mt-3 text-xs text-taupe-dark">
            Draft notice for {SITE_CONFIG.brandName} — have legal counsel review
            and insert verified business contact details prior to launch.
          </p>
        </header>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-espresso/82">
          <section>
            <h2 className="font-display-serif text-2xl text-espresso">
              1. Information you share
            </h2>
            <p className="mt-2">
              When you submit a visit enquiry on our website, we validate your
              name, email address or phone number, preferred date and time,
              party size, and any optional message you choose to provide. When
              no webhook or booking integration is configured, submissions are
              validated in preview mode only and are not stored in a database or
              shared externally.
            </p>
          </section>

          <section>
            <h2 className="font-display-serif text-2xl text-espresso">
              2. Cookies & analytics
            </h2>
            <p className="mt-2">
              This site uses no third-party advertising trackers, marketing
              cookies, or session tracking storage by default.
            </p>
          </section>

          <section>
            <h2 className="font-display-serif text-2xl text-espresso">
              3. External links & maps
            </h2>
            <p className="mt-2">
              When enabled with verified URLs, links or embeds for Google Maps
              or social platforms are governed by those services’ respective
              privacy policies.
            </p>
          </section>

          <section>
            <h2 className="font-display-serif text-2xl text-espresso">
              4. Contact
            </h2>
            <p className="mt-2">
              For privacy questions, update your verified contact email in{" "}
              <code>lib/business-config.ts</code>. Current contact slot:{" "}
              <span className="font-medium">
                {BUSINESS_CONFIG.contact.emailDisplay}
              </span>
              .
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
