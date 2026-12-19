import type { MetadataRoute } from "next";
import { SEED_TOURS } from "@/data/tours";
import { SEED_VISA_COUNTRIES } from "@/data/visa-countries";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://huecrafttravels.com"
  ).replace(/\/$/, "");

  const staticRoutes = [
    "",
    "/about",
    "/visa-services",
    "/flights",
    "/international-tours",
    "/sri-lanka-tours",
    "/domestic-tours",
    "/vehicles",
    "/hotels",
    "/experiences",
    "/customise-trip",
    "/contact",
    "/legal/privacy-policy",
    "/legal/cookie-policy",
    "/legal/terms-and-conditions",
    "/legal/cancellation-refund-policy",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const tourRoutes = SEED_TOURS.map((t) => ({
    url: `${baseUrl}/tours/${t.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  const visaRoutes = SEED_VISA_COUNTRIES.map((v) => ({
    url: `${baseUrl}/visa-services/${v.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...tourRoutes, ...visaRoutes];
}
