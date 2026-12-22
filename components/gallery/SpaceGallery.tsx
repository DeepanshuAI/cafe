"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_PHOTOS } from "@/lib/experience-data";
import { CurtainImageReveal, EDITORIAL_EASE, Reveal } from "@/components/ui/Reveal";

export function SpaceGallery() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev + 1) % GALLERY_PHOTOS.length
    );
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  }, []);

  const closeViewer = useCallback(() => {
    setActiveIndex(null);
    lastTriggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeViewer();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrev();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, closeViewer, showNext, showPrev]);

  const activePhoto = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  return (
    <section
      id="the-space"
      aria-labelledby="the-space-heading"
      className="bg-cream py-24 text-espresso md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 border-b border-espresso/14 pb-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <p className="editorial-label text-caramel-dark">06 — The Space</p>
            <h2
              id="the-space-heading"
              style={{ fontSize: "var(--type-display)" }}
              className="mt-4 font-display-serif font-light leading-[1.02] tracking-[-0.02em]"
            >
              Come for the coffee.
              <br />
              Stay for the{" "}
              <em className="italic font-normal">atmosphere.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-espresso/75">
              Limewashed walls, honed stone, smoked oak, and warm shadow play.
              Select any frame to open the full-screen study. Concept placeholder
              imagery is shown until actual café photography is provided.
            </p>
          </Reveal>
        </div>

        {/* Asymmetric Magazine Spread */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-7">
          {GALLERY_PHOTOS.map((photo, index) => (
            <Reveal
              key={photo.id}
              delay={index * 0.05}
              className={
                index === 0
                  ? "md:col-span-7"
                  : index === 1
                    ? "md:col-span-5"
                    : index === 2
                      ? "md:col-span-4"
                      : index === 3
                        ? "md:col-span-5"
                        : "md:col-span-3"
              }
            >
              <figure>
                <button
                  type="button"
                  data-cursor="Open"
                  onClick={(e) => {
                    lastTriggerRef.current = e.currentTarget;
                    setActiveIndex(index);
                  }}
                  aria-label={`Open full-screen photograph: ${photo.areaLabel} — ${photo.caption}`}
                  className="group relative block w-full overflow-hidden bg-cream-muted text-left"
                >
                  <CurtainImageReveal
                    delay={index * 0.04}
                    className={`relative w-full ${
                      index === 0
                        ? "aspect-[3/2]"
                        : index === 1
                          ? "aspect-[3/4]"
                          : index === 2
                            ? "aspect-square"
                            : index === 3
                              ? "aspect-[3/2]"
                              : "aspect-[3/4]"
                    }`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 45vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    />
                  </CurtainImageReveal>

                  <span
                    aria-hidden="true"
                    className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center bg-espresso/85 text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </button>

                <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-b border-espresso/10 pb-2.5">
                  <span className="text-xs leading-snug text-espresso/80">
                    {photo.caption}
                  </span>
                  <span className="shrink-0 editorial-label text-taupe-dark">
                    0{index + 1}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Full-Screen Accessible Lightbox */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery viewer: ${activePhoto.areaLabel}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={closeViewer}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = e.changedTouches[0]?.clientX - touchStartX.current;
              if (Math.abs(delta) > 48) {
                if (delta < 0) showNext();
                else showPrev();
              }
              touchStartX.current = null;
            }}
            className="fixed inset-0 z-[95] flex flex-col justify-between bg-espresso-deep/96 p-5 text-cream sm:p-8"
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between border-b border-cream/15 pb-4"
            >
              <div className="flex items-center gap-4">
                <span className="editorial-label text-caramel">
                  0{activeIndex + 1} / 0{GALLERY_PHOTOS.length}
                </span>
                <span className="text-sm text-cream/85">
                  {activePhoto.areaLabel}
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeViewer}
                aria-label="Close image viewer"
                className="inline-flex h-11 w-11 items-center justify-center border border-cream/30 text-cream transition-colors hover:border-caramel hover:bg-caramel"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Active Image */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative mx-auto my-6 flex w-full max-w-5xl flex-1 items-center justify-center"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhoto.id}
                  initial={
                    prefersReduced ? false : { opacity: 0, scale: 0.985 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  className="relative h-[62vh] w-full sm:h-[68vh]"
                >
                  <Image
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    fill
                    sizes="90vw"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photograph"
                className="absolute left-0 top-1/2 -translate-y-1/2 inline-flex h-12 w-12 items-center justify-center border border-cream/25 bg-espresso/75 text-cream transition-colors hover:border-caramel hover:bg-caramel sm:-left-4"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photograph"
                className="absolute right-0 top-1/2 -translate-y-1/2 inline-flex h-12 w-12 items-center justify-center border border-cream/25 bg-espresso/75 text-cream transition-colors hover:border-caramel hover:bg-caramel sm:-right-4"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Bottom Caption */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col gap-2 border-t border-cream/15 pt-4 text-xs sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="text-sm text-cream/90">{activePhoto.caption}</p>
              <p className="text-taupe">
                Concept placeholder · Use arrow keys or swipe to browse
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
