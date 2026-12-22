import { OrchidMark } from "@/components/ui/OrchidMark";
import { EditorialLinkButton } from "@/components/ui/EditorialButton";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/lib/business-config";

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="dark-section film-grain relative overflow-hidden bg-espresso py-28 text-cream md:py-40"
    >
      {/* Subtle architectural concentric ring backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[540px] w-[540px] rounded-full border border-cream/6 sm:h-[740px] sm:w-[740px]" />
        <div className="absolute h-[360px] w-[360px] rounded-full border border-caramel/12 sm:h-[480px] sm:w-[480px]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-5 text-center sm:px-8">
        <div className="eo-float-slow">
          <OrchidMark
            className="h-12 w-12"
            strokePrimary="#F5EFE5"
            strokeAccent="#BA7753"
          />
        </div>

        <Reveal delay={0.08}>
          <p className="mt-7 editorial-label text-caramel">
            10 — An Invitation
          </p>
          <h2
            id="final-cta-heading"
            style={{ fontSize: "var(--type-display)" }}
            className="mt-5 font-display-serif font-light leading-[1.01] tracking-[-0.02em]"
          >
            Make a little room for{" "}
            <em className="italic font-normal text-cream">something good.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-cream/78 sm:text-lg">
            Coffee, conversations and moments that deserve a little more time.
          </p>
        </Reveal>

        <Reveal delay={0.16} className="mt-10 flex flex-wrap justify-center gap-4">
          <EditorialLinkButton href="/visit" variant="primary-dark" withArrow>
            Come Find Us
          </EditorialLinkButton>
          <EditorialLinkButton href="/menu" variant="outline-dark">
            Browse the Menu
          </EditorialLinkButton>
        </Reveal>

        <p className="mt-14 editorial-label text-taupe/90">
          {SITE_CONFIG.brandName} · {SITE_CONFIG.positioning}
        </p>
      </div>
    </section>
  );
}
