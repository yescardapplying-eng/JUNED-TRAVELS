import type { Metadata, Viewport } from "next";
import { Manrope, Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG, HOMEPAGE_SEO } from "@/content/business/site-config";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContactActions } from "@/components/navigation/FloatingContactActions";
import { RevealObserver } from "@/components/animations/RevealObserver";
import { AnalyticsScripts } from "@/components/seo/AnalyticsScripts";
import {
  JsonLd,
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
} from "@/components/seo/JsonLd";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#071C35",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: HOMEPAGE_SEO.title,
    template: "%s",
  },
  description: HOMEPAGE_SEO.description,
  applicationName: SITE_CONFIG.businessName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.businessName,
    title: HOMEPAGE_SEO.title,
    description: HOMEPAGE_SEO.description,
    images: [
      {
        url: SITE_CONFIG.brandAssets.ogImage,
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.businessName} — ${SITE_CONFIG.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOMEPAGE_SEO.title,
    description: HOMEPAGE_SEO.description,
    images: [SITE_CONFIG.brandAssets.ogImage],
  },
  ...(SITE_CONFIG.analytics.googleSiteVerification
    ? {
        verification: {
          google: SITE_CONFIG.analytics.googleSiteVerification,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${barlowCondensed.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#101828]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#F56B16] focus:px-4 focus:py-2 focus:text-white focus:font-bold"
        >
          Skip to main content
        </a>

        <JsonLd data={buildOrganizationJsonLd()} />
        <JsonLd data={buildWebSiteJsonLd()} />

        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingContactActions />
        <RevealObserver />
        <AnalyticsScripts />
      </body>
    </html>
  );
}
