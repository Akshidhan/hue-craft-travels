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
        <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#F7F5E9]">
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
              className="text-[15px] font-medium text-[#E3B85C]"
            >
              Handpicked stays · Sri Lanka &amp; worldwide
            </p>
            <h1
              data-hero-lead
              className="mt-2 font-display text-[44px] font-normal leading-[1.04] sm:text-[64px] lg:text-[76px]"
            >
              Hotels &amp; <em className="italic text-[#E3B85C]">stays</em>
            </h1>
            <p
              data-hero-support
              className="mt-4 text-[17px] leading-relaxed text-[#F7F5E9]/88"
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
