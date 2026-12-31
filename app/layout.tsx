import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/business-config";
import { WEBMASTER_VERIFICATION } from "@/lib/seo-config";
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
  serializeJsonLd,
} from "@/lib/schema";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CursorAccent } from "@/components/ui/CursorAccent";
import { Navbar } from "@/components/navigation/Navbar";
import { StickyMobileVisitBar } from "@/components/navigation/StickyMobileVisitBar";
import { Footer } from "@/components/footer/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: SITE_CONFIG.themeColor,
  width: "device-width",
  initialScale: 1,
};

const verificationConfig: Metadata["verification"] = {
  ...(WEBMASTER_VERIFICATION.googleMetaToken
    ? { google: WEBMASTER_VERIFICATION.googleMetaToken }
    : {}),
  ...(WEBMASTER_VERIFICATION.bingMetaToken
    ? {
        other: {
          "msvalidate.01": WEBMASTER_VERIFICATION.bingMetaToken,
        },
      }
    : {}),
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.brandName} — Specialty Coffee, Matcha & Seasonal Café`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.brandName,
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg" }],
  },
  ...(Object.keys(verificationConfig).length > 0
    ? { verification: verificationConfig }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = serializeJsonLd(buildOrganizationSchema());
  const webSiteJsonLd = serializeJsonLd(buildWebSiteSchema());
  const ga4Id = WEBMASTER_VERIFICATION.ga4MeasurementId;

  return (
    <html
      lang={SITE_CONFIG.locale}
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-cream text-espresso font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-espresso focus:px-4 focus:py-3 focus:text-xs focus:uppercase focus:tracking-[0.2em] focus:text-cream"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: organizationJsonLd }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: webSiteJsonLd }}
        />

        {ga4Id ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${ga4Id}',{anonymize_ip:true});`}
            </Script>
          </>
        ) : null}

        <SmoothScrollProvider>
          <ScrollProgress />
          <CursorAccent />
          <Navbar />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <Footer />
          <StickyMobileVisitBar />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
