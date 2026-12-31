import type { Metadata } from "next";
import { BUSINESS_CONFIG, SITE_CONFIG, getVerifiedCityState } from "@/lib/business-config";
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

const verifiedCityState = getVerifiedCityState();
const citySuffix = verifiedCityState ? ` in ${verifiedCityState}` : "";
const neighbourhoodPrefix =
  BUSINESS_CONFIG.address.verified && BUSINESS_CONFIG.address.neighbourhood
    ? `${BUSINESS_CONFIG.address.neighbourhood}, `
    : "";

export const metadata: Metadata = buildPageMetadata({
  title: verifiedCityState
    ? `Café in ${verifiedCityState} | Coffee, Matcha & Plates`
    : "Specialty Coffee, Matcha & Café Plates",
  description: verifiedCityState
    ? `Discover ${SITE_CONFIG.brandName}, a welcoming café in ${neighbourhoodPrefix}${verifiedCityState}. Explore single-origin espresso, ceremonial matcha, baked pastries, desserts, and calm all-day dining.`
    : `Discover ${SITE_CONFIG.brandName} — thoughtfully brewed espresso, ceremonial matcha, laminated pastries, desserts, and seasonal plates crafted for unhurried moments${citySuffix}.`,
  path: "/",
  image: "/images/hero-cafe-interior.jpg",
  imageAlt:
    "EMBER & ORCHID specialty café interior at dusk with travertine counter and warm amber pendant lights",
});

export default function HomePage() {
  const cafeSchema = buildCafeLocalBusinessSchema();

  return (
    <>
      {cafeSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(cafeSchema) }}
        />
      ) : null}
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
