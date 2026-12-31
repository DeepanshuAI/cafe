"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import {
  BUSINESS_CONFIG,
  getLocationLabel,
  getOpeningStatus,
  getVerifiedCityState,
  type LiveOpeningStatus,
} from "@/lib/business-config";
import { EditorialLinkButton } from "@/components/ui/EditorialButton";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<LiveOpeningStatus>(() =>
    getOpeningStatus()
  );

  useEffect(() => {
    setStatus(getOpeningStatus(new Date()));
    const interval = window.setInterval(() => {
      setStatus(getOpeningStatus(new Date()));
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  // Load GSAP ScrollTrigger dynamically only on desktop fine-pointer devices.
  useEffect(() => {
    if (!sectionRef.current || !bgRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) {
      return;
    }

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled || !sectionRef.current || !bgRef.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          gsap.to(bgRef.current, {
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }, sectionRef);
        cleanup = () => ctx.revert();
      }
    );

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  const locationLabel = getLocationLabel();
  const verifiedCityState = getVerifiedCityState();
  const eyebrowText = verifiedCityState
    ? `Specialty Café in ${verifiedCityState}`
    : `Specialty Coffee, Matcha & Seasonal Kitchen · ${BUSINESS_CONFIG.address.state}`;

  return (
    <section
      ref={sectionRef}
      aria-label="Welcome to Ember & Orchid"
      className="dark-section relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-espresso text-cream md:h-[100svh] md:min-h-[640px] md:max-h-[980px]"
    >
      {/* Parallax Background Photograph — LCP priority */}
      <div
        ref={bgRef}
        className="absolute inset-0 -top-[5%] h-[110%] w-full"
      >
        <div className="eo-hero-scale relative h-full w-full">
          <Image
            src="/images/hero-cafe-interior.jpg"
            alt="EMBER & ORCHID specialty café interior at dusk with curved travertine espresso bar, glowing amber pendant lights, and white orchid"
            fill
            priority
            fetchPriority="high"
            quality={82}
            sizes="100vw"
            className="object-cover object-[66%_center] md:object-center"
          />
        </div>
      </div>

      {/* Targeted Scrims — preserving right-side architectural glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-espresso/92 via-espresso/58 to-espresso/18"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-espresso/75 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-espresso/90 via-espresso/38 to-transparent"
      />

      {/* Top Spacer for fixed header */}
      <div className="h-20 shrink-0 md:h-24" aria-hidden="true" />

      {/* Center Editorial Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 py-8 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="eo-fade-up editorial-label flex items-center gap-3 text-caramel">
            <span className="inline-block h-px w-8 shrink-0 bg-caramel" aria-hidden="true" />
            <span>{eyebrowText}</span>
          </p>

          <h1
            style={{ fontSize: "var(--type-hero)" }}
            className="mt-5 font-display-serif font-light leading-[1.0] tracking-[-0.02em] text-cream sm:mt-6"
          >
            <span className="block overflow-hidden">
              <span className="eo-line-1 block">
                {verifiedCityState
                  ? `Specialty coffee in ${BUSINESS_CONFIG.address.city}.`
                  : "Specialty coffee & slow plates."}
              </span>
            </span>{" "}
            <span className="block overflow-hidden pb-1">
              <span className="eo-line-2 block">
                Stay a{" "}
                <em className="italic font-normal text-cream/95">
                  little longer.
                </em>
              </span>
            </span>
          </h1>

          <p className="eo-fade-up mt-6 max-w-xl text-base leading-relaxed text-cream/85 sm:mt-7 sm:text-lg">
            Thoughtfully brewed single-origin espresso, ceremonial matcha,
            laminated pastries, and seasonal plates shaped for quiet mornings
            and unhurried evenings.
          </p>

          <div className="eo-fade-up mt-9 flex flex-col gap-3.5 sm:mt-10 sm:flex-row sm:items-center sm:gap-5">
            <EditorialLinkButton href="/menu" variant="primary-dark" withArrow>
              Explore the Menu
            </EditorialLinkButton>
            <EditorialLinkButton href="/visit" variant="outline-dark">
              Visit & Hours
            </EditorialLinkButton>
          </div>
        </div>
      </div>

      {/* Bottom Metadata & Scroll Indicator */}
      <div className="relative z-10 border-t border-cream/15">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-4 text-xs text-cream/82 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-5 lg:px-12">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="inline-flex items-center gap-2 tracking-[0.04em]">
              <MapPin className="h-3.5 w-3.5 text-caramel" aria-hidden="true" />
              <span>{locationLabel}</span>
            </span>

            <span
              aria-hidden="true"
              className="hidden h-3 w-px bg-cream/20 sm:inline-block"
            />

            <Link
              href="/visit#hours"
              className="inline-flex items-center gap-2 transition-colors hover:text-cream"
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${
                  status.isVerified
                    ? status.isOpen
                      ? "bg-sage"
                      : "bg-caramel"
                    : "bg-taupe"
                }`}
              />
              <span suppressHydrationWarning>
                {status.label}
                {status.detail ? ` · ${status.detail}` : ""}
              </span>
              <ArrowUpRight className="h-3 w-3 opacity-65" aria-hidden="true" />
            </Link>
          </div>

          <a
            href="#brand-intro"
            className="group hidden items-center gap-3 editorial-label text-cream/78 transition-colors hover:text-cream sm:inline-flex"
          >
            <span>Scroll to explore</span>
            <ArrowDown
              className="h-3.5 w-3.5 text-caramel transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
