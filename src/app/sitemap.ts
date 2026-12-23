import type { MetadataRoute } from "next";
import { fetchTours, fetchVisaCountries } from "@/lib/data/catalog";
import { getSiteUrl } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const now = new Date();

  const staticEntries: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/sri-lanka-tours", changeFrequency: "weekly", priority: 0.9 },
    { path: "/international-tours", changeFrequency: "weekly", priority: 0.9 },
    { path: "/domestic-tours", changeFrequency: "weekly", priority: 0.85 },
    { path: "/visa-services", changeFrequency: "weekly", priority: 0.9 },
    { path: "/flights", changeFrequency: "weekly", priority: 0.85 },
    { path: "/vehicles", changeFrequency: "weekly", priority: 0.85 },
    { path: "/hotels", changeFrequency: "weekly", priority: 0.85 },
    { path: "/experiences", changeFrequency: "weekly", priority: 0.85 },
    { path: "/customise-trip", changeFrequency: "weekly", priority: 0.9 },
    { path: "/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.75 },
    { path: "/legal/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/legal/cookie-policy", changeFrequency: "yearly", priority: 0.3 },
    {
      path: "/legal/terms-and-conditions",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      path: "/legal/cancellation-refund-policy",
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const staticRoutes: MetadataRoute.Sitemap = staticEntries.map((entry) => ({
    url: `${baseUrl}${entry.path}`,
    lastModified: now,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));

  const [tours, visaCountries] = await Promise.all([
    fetchTours(),
    fetchVisaCountries(),
  ]);

  const tourRoutes: MetadataRoute.Sitemap = tours.map((t) => ({
    url: `${baseUrl}/tours/${t.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const visaRoutes: MetadataRoute.Sitemap = visaCountries.map((v) => ({
    url: `${baseUrl}/visa-services/${v.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...tourRoutes, ...visaRoutes];
}
