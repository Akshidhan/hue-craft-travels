import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { RelatedServicesStrip } from "@/components/common/RelatedServicesStrip";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroChoreography } from "@/components/motion/MotionPrimitives";
import { HotelsClient } from "@/components/hotels/HotelsClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Hotels & Stays",
  description:
    "Book luxury hotels, boutique stays, private villas, resorts, guest houses, and homestays across Sri Lanka and worldwide with elsewhere Travels & Tours.",
  path: "/hotels",
  image: "/images/real/sri-lanka-hotel.jpg",
  imageAlt: "Luxury resorts, boutique villas and hotels across Sri Lanka and worldwide",
});

export default function HotelsPage() {
  return (
    <SiteShell>
      <HeroChoreography>
        <section className="relative overflow-hidden bg-forest py-20 text-cream">
          <div data-hero-bg className="absolute inset-0">
            <Image
              src="/images/real/sri-lanka-hotel.jpg"
              alt=""
              fill
              preload
              sizes="100vw"
              className="object-cover opacity-35"
            />
          </div>
          <div className="section-container relative z-10 max-w-3xl">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Hotels & stays", href: "/hotels" },
              ]}
            />
            <p
              data-hero-support
              className="text-body-sm font-medium text-sun-gold"
            >
              Handpicked stays · Sri Lanka &amp; worldwide
            </p>
            <h1
              data-hero-lead
              className="mt-2 font-display text-display-sm font-normal leading-display sm:text-display-xl lg:text-display-hero"
            >
              Hotels &amp; <em className="italic text-sun-gold">stays</em>
            </h1>
            <p
              data-hero-support
              className="mt-4 text-body leading-relaxed text-cream/88"
            >
              From coastal resorts and heritage tea bungalows to private pool
              villas, charming guest houses, and authentic rural homestays —
              chosen around your dates and budget.
            </p>
          </div>
        </section>
      </HeroChoreography>

      <HotelsClient />

      <RelatedServicesStrip
        paths={[
          "/sri-lanka-tours",
          "/international-tours",
          "/vehicles",
          "/flights",
        ]}
      />
    </SiteShell>
  );
}
