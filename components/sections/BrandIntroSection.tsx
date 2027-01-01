import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CurtainImageReveal, Reveal } from "@/components/ui/Reveal";
import { OrchidMark } from "@/components/ui/OrchidMark";

export function BrandIntroSection() {
  return (
    <section
      id="brand-intro"
      aria-labelledby="brand-intro-heading"
      className="bg-cream py-24 text-espresso md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy */}
          <div className="lg:col-span-7 lg:pr-8">
            <Reveal>
              <p className="editorial-label text-caramel-dark">
                02 — Philosophy
              </p>
              <h2
                id="brand-intro-heading"
                style={{ fontSize: "var(--type-display)" }}
                className="mt-6 font-display-serif font-light leading-[0.98] tracking-[-0.025em] text-espresso"
              >
                More than coffee.{" "}
                <br />
                <em className="italic font-normal text-caramel-dark">
                  A feeling.
                </em>
              </h2>
            </Reveal>

            <Reveal delay={0.14} className="mt-9 max-w-xl space-y-5">
              <p className="text-lg leading-relaxed text-espresso/88 sm:text-xl font-light">
                Some days call for more than a hurried caffeine stop. A quiet
                table, single-origin espresso pulled with care, warm breakfast
                pastry, and a conversation that stretches unhurriedly.
              </p>
              <p className="text-base leading-relaxed text-espresso/75">
                Designed as an unhurried coffee shop and breakfast café in
                Rewari, Haryana, EMBER &amp; ORCHID pairs precision espresso and
                ceremonial matcha craft with natural travertine, smoked oak, and
                calm acoustics from morning light to twilight.
              </p>
              <Link
                href="/our-story"
                className="editorial-link inline-flex items-center gap-2 pt-1 text-xs font-medium uppercase tracking-[0.2em] text-caramel-dark hover:text-espresso"
              >
                <span>Read our café philosophy</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Reveal>

            <Reveal
              delay={0.22}
              className="mt-12 flex items-center gap-5 border-t border-espresso/14 pt-8"
            >
              <OrchidMark
                className="h-9 w-9 shrink-0"
                strokePrimary="#241A16"
                strokeAccent="#8E4F2F"
              />
              <p className="max-w-sm text-xs leading-relaxed text-espresso/72">
                <span className="editorial-label block text-espresso">
                  Ritual, not rush
                </span>
                Every detail—extraction weight, milk texture, stoneware warmth,
                and seasonal ingredients—belongs to the pour.
              </p>
            </Reveal>
          </div>

          {/* Expressive Vertical Portrait */}
          <div className="lg:col-span-5">
            <figure>
              <CurtainImageReveal className="aspect-[3/4] w-full bg-cream-muted">
                <Image
                  src="/images/brand-intro-ritual.jpg"
                  alt="Sunlit travertine café corner table beside linen curtains with a stoneware latte cup and a single white orchid in a dark clay bud vase"
                  width={900}
                  height={1200}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="h-full w-full object-cover"
                />
              </CurtainImageReveal>
              <figcaption className="mt-3.5 flex items-baseline justify-between gap-4 border-b border-espresso/12 pb-2.5 text-xs text-taupe-dark">
                <span>Morning light, linen shadows, and stoneware calm.</span>
                <span className="editorial-label shrink-0">Interior Study</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
