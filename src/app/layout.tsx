import type { Metadata } from "next";
import localFont from "next/font/local";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { CurrencyProvider } from "@/components/providers/CurrencyProvider";
import { TravelAgencyJsonLd, WebSiteJsonLd } from "@/components/seo/JsonLd";
import { Analytics } from "@/components/common/Analytics";
import { AppLoader } from "@/components/common/AppLoader";
import { siteConfig } from "@/i18n/en";
import { getLiveExchangeRate } from "@/lib/exchange-rate";
import { getSiteUrl } from "@/lib/seo";
import "./globals.css";

const instrumentSerif = localFont({
  src: [
    {
      path: "./fonts/instrument-serif-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/instrument-serif-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-display",
  display: "swap",
});

const figtree = localFont({
  src: "./fonts/figtree-latin-wght-normal.woff2",
  weight: "300 900",
  variable: "--font-sans",
  display: "swap",
});

const DEFAULT_DESCRIPTION =
  "Private tours across Sri Lanka, international holidays, 22-country visa guidance, flight booking, curated hotels & private chauffeur vehicles — planned by one team in Colombo.";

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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialRate = await getLiveExchangeRate();

  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${figtree.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/brand/loader-cream.webp"
          type="image/webp"
          fetchPriority="high"
        />
      </head>
      <body className="min-h-screen overflow-x-clip bg-[#F7F5E9] font-sans text-[17px] text-[#14231C] antialiased selection:bg-[#C6923C]/25 selection:text-[#0B3B2E]">
        <TravelAgencyJsonLd />
        <WebSiteJsonLd />
        <Analytics />
        <QueryProvider>
          <CurrencyProvider initialRate={initialRate}>
            <AppLoader>{children}</AppLoader>
          </CurrencyProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
