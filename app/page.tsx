import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildCafeLocalBusinessSchema,
  serializeJsonLd,
} from "@/lib/schema";
import { HeroSection } from "@/components/sections/HeroSection";
import { BrandIntroSection } from "@/components/sections/BrandIntroSection";
import { SignatureExperiencesSection } from "@/components/sections/SignatureExperiencesSection";
import { MenuShowcase } from "@/components/menu/MenuShowcase";
import { CinematicFeatureSection } from "@/components/sections/CinematicFeatureSection";
import { SpaceGallery } from "@/components/gallery/SpaceGallery";
import { OurStorySection } from "@/components/sections/OurStorySection";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import { LocationSection } from "@/components/sections/LocationSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = buildPageMetadata({
  title: "A Little Escape from the Ordinary | Neighbourhood Café",
  description:
    "Discover EMBER & ORCHID — a contemporary neighbourhood café offering thoughtfully brewed coffee, ceremonial matcha, seasonal plates, and warm evening calm.",
  path: "/",
  image: "/images/hero-cafe-interior.jpg",
  imageAlt:
    "EMBER & ORCHID contemporary café interior at golden dusk with travertine counter and warm amber pendant lights",
});

export default function HomePage() {
  const cafeJsonLd = serializeJsonLd(buildCafeLocalBusinessSchema());

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: cafeJsonLd }}
      />
      <HeroSection />
      <BrandIntroSection />
      <SignatureExperiencesSection />
      <MenuShowcase />
      <CinematicFeatureSection />
      <SpaceGallery />
      <OurStorySection />
      <TestimonialsCarousel />
      <LocationSection />
      <FinalCtaSection />
    </>
  );
}
