import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/business-config";

interface BuildPageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  noIndex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
}

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_CONFIG.siteUrl}${normalized === "/" ? "" : normalized}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/images/hero-cafe-interior.jpg",
  imageAlt = `${SITE_CONFIG.brandName} — contemporary specialty café interior with travertine bar and warm amber pendants`,
  type = "website",
  noIndex = false,
  publishedTime,
  modifiedTime,
}: BuildPageMetadataOptions): Metadata {
  const canonicalUrl = absoluteUrl(path);
  const fullTitle =
    path === "/" ? `${title} | ${SITE_CONFIG.brandName}` : `${title} | ${SITE_CONFIG.brandName}`;
  const ogImageUrl = absoluteUrl(image);

  return {
    title: path === "/" ? { absolute: fullTitle } : title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type,
      locale: SITE_CONFIG.ogLocale,
      url: canonicalUrl,
      siteName: SITE_CONFIG.brandName,
      title: fullTitle,
      description,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: ogImageUrl,
          width: 1600,
          height: 900,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImageUrl],
    },
  };
}
