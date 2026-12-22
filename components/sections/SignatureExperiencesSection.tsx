import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SIGNATURE_EXPERIENCES } from "@/lib/experience-data";
import { CurtainImageReveal, Reveal } from "@/components/ui/Reveal";

export function SignatureExperiencesSection() {
  const [morning, afternoon, evening] = SIGNATURE_EXPERIENCES;

  return (
    <section
      id="experiences"
      aria-labelledby="experiences-heading"
      className="dark-section film-grain bg-espresso py-24 text-cream md:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 border-b border-cream/14 pb-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="editorial-label text-caramel">
              03 — Signature Experiences
            </p>
            <h2
              id="experiences-heading"
              style={{ fontSize: "var(--type-display)" }}
              className="mt-4 font-display-serif font-light leading-[1.02] tracking-[-0.02em]"
            >
              Three quiet chapters{" "}
              <em className="italic font-normal text-cream/92">
                of the day.
              </em>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pl-8">
            <p className="text-base leading-relaxed text-cream/75">
              Some places are meant to be found at the hour you need them most.
              Whether you arrive early with a notebook or settle in after dusk,
              the room shifts with you.
            </p>
          </Reveal>
        </div>

        {/* Asymmetric Editorial Trio */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* 01 — Tall Left */}
          <Reveal className="lg:col-span-4">
            <ExperienceCard experience={morning} imageClass="aspect-[3/4]" />
          </Reveal>

          {/* 02 — Offset Center Portrait */}
          <Reveal delay={0.1} className="lg:col-span-4 lg:mt-16">
            <ExperienceCard experience={afternoon} imageClass="aspect-[3/4]" />
          </Reveal>

          {/* 03 — Wide Atmospheric Right Anchor */}
          <Reveal delay={0.18} className="lg:col-span-4 lg:flex lg:flex-col lg:justify-between">
            <ExperienceCard experience={evening} imageClass="aspect-[16/10]" />
            <div className="mt-10 hidden border-t border-cream/14 pt-6 lg:block">
              <p className="editorial-label text-taupe">
                Your next favourite corner
              </p>
              <p className="mt-2 font-display-serif text-2xl font-light italic text-cream/90">
                “Not just another coffee break.”
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({
  experience,
  imageClass,
}: {
  experience: (typeof SIGNATURE_EXPERIENCES)[number];
  imageClass: string;
}) {
  return (
    <Link
      href={experience.href}
      data-cursor="Explore"
      className="group block h-full focus-visible:outline-offset-4"
    >
      <div className={`relative w-full overflow-hidden bg-charcoal ${imageClass}`}>
        <CurtainImageReveal className="h-full w-full">
          <Image
            src={experience.image}
            alt={experience.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          />
        </CurtainImageReveal>
      </div>

      <div className="mt-5 border-b border-cream/15 pb-6">
        <div className="flex items-center justify-between gap-4">
          <span className="editorial-label text-caramel">
            {experience.index} — {experience.timeHint}
          </span>
          <ArrowUpRight
            className="h-4 w-4 text-cream/65 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-caramel"
            aria-hidden="true"
          />
        </div>

        <h3 className="mt-3 font-display-serif text-3xl font-light text-cream transition-colors group-hover:text-cream/90">
          {experience.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-cream/74">
          {experience.description}
        </p>
        <span className="mt-4 inline-flex items-center gap-2 editorial-label text-cream/80 transition-colors group-hover:text-caramel">
          {experience.ctaLabel}
        </span>
      </div>
    </Link>
  );
}
