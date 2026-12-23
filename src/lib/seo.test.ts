import { describe, expect, it } from "vitest";
import { buildPageMetadata, DEFAULT_SITE_URL, getSiteUrl } from "@/lib/seo";
import { SEED_TOURS } from "@/data/tours";
import { SEED_VISA_COUNTRIES } from "@/data/visa-countries";
import { SEED_FEATURED_DESTINATIONS } from "@/data/featured-destinations";
import { SEED_EXPERIENCES, SEED_VEHICLES } from "@/data/vehicles-experiences";

const CLEAN_SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

describe("SEO Metadata, Canonicals, NoIndex & Clean Slugs", () => {
  it("falls back to HTTPS default site URL instead of localhost", () => {
    const prev = process.env.NEXT_PUBLIC_SITE_URL;
    delete process.env.NEXT_PUBLIC_SITE_URL;
    expect(getSiteUrl()).toBe(DEFAULT_SITE_URL);
    expect(getSiteUrl().startsWith("https://")).toBe(true);
    if (prev !== undefined) process.env.NEXT_PUBLIC_SITE_URL = prev;
  });

  it("generates canonical URL, Open Graph image, Twitter card & optional noindex", () => {
    const publicMeta = buildPageMetadata({
      title: "Sri Lanka Inbound Tour Packages",
      description: "Curated cultural, wildlife and tea country tours across Sri Lanka.",
      path: "/sri-lanka-tours",
      image: "/images/hero-sri-lanka.jpg",
    });

    expect(publicMeta.alternates?.canonical).toBe("/sri-lanka-tours");
    expect(publicMeta.openGraph?.url).toBe("/sri-lanka-tours");
    expect(publicMeta.twitter).toMatchObject({ card: "summary_large_image" });
    expect(publicMeta.robots).toBeUndefined();

    const privateMeta = buildPageMetadata({
      title: "Admin",
      description: "Private admin area.",
      path: "/admin",
      noIndex: true,
    });
    expect(privateMeta.robots).toMatchObject({ index: false, follow: false });
  });

  it("ensures all 68 catalog slugs are clean, lowercase, hyphenated, and unique per collection", () => {
    const collections = [
      { name: "tours", slugs: SEED_TOURS.map((t) => t.slug) },
      { name: "visas", slugs: SEED_VISA_COUNTRIES.map((v) => v.slug) },
      { name: "vehicles", slugs: SEED_VEHICLES.map((v) => v.slug) },
      { name: "experiences", slugs: SEED_EXPERIENCES.map((e) => e.slug) },
      {
        name: "featured_destinations",
        slugs: SEED_FEATURED_DESTINATIONS.map((d) => d.slug),
      },
    ];

    for (const col of collections) {
      const seen = new Set<string>();
      for (const slug of col.slugs) {
        expect(CLEAN_SLUG_RE.test(slug), `${col.name}: invalid slug "${slug}"`).toBe(
          true
        );
        expect(seen.has(slug), `${col.name}: duplicate slug "${slug}"`).toBe(
          false
        );
        seen.add(slug);
      }
    }
  });
});
