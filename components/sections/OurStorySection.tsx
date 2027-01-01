import Image from "next/image";
import { CurtainImageReveal, Reveal } from "@/components/ui/Reveal";
import { EditorialLinkButton } from "@/components/ui/EditorialButton";

export function OurStorySection() {
  return (
    <section
      id="our-story"
      aria-labelledby="our-story-heading"
      className="dark-section film-grain bg-espresso py-24 text-cream md:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Human-Centred Craft Photograph */}
          <div className="lg:col-span-5">
            <figure>
              <CurtainImageReveal className="aspect-[3/4] w-full bg-charcoal">
                <Image
                  src="/images/story-craft.jpg"
                  alt="Artisan barista hands in a muted sage linen apron pouring silky microfoam rosetta latte art into a handmade dark stoneware cup"
                  width={900}
                  height={1200}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="h-full w-full object-cover"
                />
              </CurtainImageReveal>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-b border-cream/12 pb-2.5 text-xs text-taupe">
                <span>Unhurried milk texturing and small-batch service.</span>
                <span className="editorial-label shrink-0">Barista Craft</span>
              </figcaption>
            </figure>
          </div>

          {/* Editorial Narrative */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="editorial-label text-caramel">07 — Our Story</p>
              <h2
                id="our-story-heading"
                style={{ fontSize: "var(--type-display)" }}
                className="mt-5 font-display-serif font-light leading-[1.02] tracking-[-0.02em]"
              >
                Built around the{" "}
                <em className="italic font-normal text-cream/95">
                  little things.
                </em>
              </h2>
            </Reveal>

            <Reveal delay={0.12} className="mt-8 grid gap-7 sm:grid-cols-2">
              <p className="text-base leading-relaxed text-cream/80">
                Ember &amp; Orchid began with a simple idea for a neighbourhood
                coffee shop in Rewari: too many rooms feel rushed the moment you
                sit down. We balanced precision coffee craft with the warmth of
                a quiet living room—where textures stay honest and hospitality
                never feels stiff.
              </p>
              <p className="text-base leading-relaxed text-cream/74">
                Every choice is deliberate: balanced single-origin espresso over
                harsh bitterness, stoneware vessels that hold heat, seasonal
                ingredients prepared cleanly, and room to finish a book or a
                conversation.
              </p>
            </Reveal>

            <Reveal
              delay={0.2}
              className="mt-12 grid grid-cols-3 gap-6 border-y border-cream/14 py-7"
            >
              <div>
                <p className="font-display-serif text-2xl text-caramel sm:text-3xl">
                  Small-batch
                </p>
                <p className="mt-1 text-xs text-cream/75">Dialed daily</p>
              </div>
              <div>
                <p className="font-display-serif text-2xl text-caramel sm:text-3xl">
                  Seasonal
                </p>
                <p className="mt-1 text-xs text-cream/75">Honest plates</p>
              </div>
              <div>
                <p className="font-display-serif text-2xl text-caramel sm:text-3xl">
                  Unhurried
                </p>
                <p className="mt-1 text-xs text-cream/75">Warm hospitality</p>
              </div>
            </Reveal>

            <Reveal delay={0.26} className="mt-10 flex flex-wrap gap-4">
              <EditorialLinkButton
                href="/our-story"
                variant="outline-dark"
                withArrow
              >
                Read Our Story
              </EditorialLinkButton>
              <EditorialLinkButton
                href="/coffee-journal"
                variant="ghost-dark"
              >
                Explore Coffee Journal
              </EditorialLinkButton>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
