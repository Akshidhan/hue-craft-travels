import type { Metadata } from "next";
import localFont from "next/font/local";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { TravelAgencyJsonLd, WebSiteJsonLd } from "@/components/seo/JsonLd";
import { Analytics } from "@/components/common/Analytics";
import { siteConfig } from "@/i18n/en";
import { getSiteUrl } from "@/lib/seo";
import "./globals.css";

const fraunces = localFont({
  src: "./fonts/fraunces-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = localFont({
  src: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-sans",
  display: "swap",
});

const DEFAULT_DESCRIPTION =
  "Sri Lanka's full-service travel platform for bespoke inbound tours, global holidays, 22-country visa guidance, international flights, hotels & chauffeur fleets.";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${siteConfig.brandName} | Sri Lanka & Global Tours, Visas & Fleet`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: DEFAULT_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_LK",
    siteName: siteConfig.brandName,
    url: "/",
    title: `${siteConfig.brandName} | ${siteConfig.tagline}`,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteConfig.brandName} — ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName} | ${siteConfig.tagline}`,
    description: DEFAULT_DESCRIPTION,
    images: ["/twitter-image"],
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakartaSans.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen overflow-x-clip bg-[#FAF7F2] font-sans text-[#17211E] antialiased selection:bg-[#C6973F]/25 selection:text-[#0B3B2E]">
        <TravelAgencyJsonLd />
        <WebSiteJsonLd />
        <Analytics />
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
