"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { CurtainImageReveal, Reveal } from "@/components/ui/Reveal";
import { EditorialLinkButton } from "@/components/ui/EditorialButton";

export function CinematicFeatureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !mediaRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) {
      return;
    }

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled || !sectionRef.current || !mediaRef.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          gsap.fromTo(
            mediaRef.current,
            { y: -24 },
            {
              y: 24,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }, sectionRef);
        cleanup = () => ctx.revert();
      }
    );

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="cinematic-feature-heading"
      className="dark-section film-grain relative overflow-hidden bg-charcoal py-24 text-cream md:py-36"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
          {/* Oversized Overlapping Headline */}
          <div className="relative z-20 lg:col-span-5 lg:-mr-24">
            <Reveal>
              <p className="editorial-label text-caramel">
                05 — The Craft Pause
              </p>
              <h2
                id="cinematic-feature-heading"
                style={{ fontSize: "var(--type-display)" }}
                className="mt-5 font-display-serif font-light leading-[0.98] tracking-[-0.02em] text-cream drop-shadow-[0_4px_24px_rgba(26,18,15,0.45)]"
              >
                Good things take a{" "}
                <em className="italic font-normal text-cream">little time.</em>
              </h2>
            </Reveal>

            <Reveal delay={0.12} className="mt-8 max-w-md lg:pl-12">
              <p className="text-base leading-relaxed text-cream/80">
                Every espresso shot is weighed, tasted, and dialed in across the
                day. Chocolate ganache settles slowly before service, and warm
                plates leave the kitchen when texture and aroma peak.
              </p>
              <div className="mt-8 flex flex-wrap gap-5">
                <EditorialLinkButton
                  href="/menu?category=desserts"
                  variant="ghost-dark"
                  withArrow
                >
                  Explore desserts & coffee
                </EditorialLinkButton>
                <EditorialLinkButton
                  href="/coffee-journal/coffee-matcha-and-dessert-pairings"
                  variant="ghost-dark"
                >
                  Pairing notes
                </EditorialLinkButton>
              </div>
            </Reveal>
          </div>

          {/* Dramatic Macro Photograph */}
          <div className="lg:col-span-7 lg:col-start-6">
            <div ref={mediaRef}>
              <CurtainImageReveal className="aspect-[3/4] w-full max-w-[680px] lg:ml-auto">
                <Image
                  src="/images/cinematic-pour.jpg"
                  alt="Glossy dark chocolate and roasted espresso ganache pouring in a warm ribbon onto a dark cocoa torte dusted with flaky sea salt"
                  width={900}
                  height={1200}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="h-full w-full object-cover"
                />
              </CurtainImageReveal>
            </div>
            <p className="mt-4 text-right font-sans text-[11px] uppercase tracking-[0.18em] text-taupe lg:ml-auto lg:max-w-[680px]">
              70% espresso ganache & flaky sea salt study
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
