"use client";

import { SectionHeading } from "@/components/common/SectionHeading";
import { PopOutDestinationCard } from "@/components/common/PopOutDestinationCard";
import { useFeaturedDestinationsQuery } from "@/hooks/queries/use-catalog";
import { SEED_FEATURED_DESTINATIONS } from "@/data/featured-destinations";
import { safeInternalHref } from "@/lib/validation/admin";
import type { FeaturedDestination } from "@/types/domain";

interface FeaturedDestinationsGridProps {
  initialDestinations?: FeaturedDestination[];
}

export function FeaturedDestinationsGrid({
  initialDestinations,
}: FeaturedDestinationsGridProps) {
  const { data } = useFeaturedDestinationsQuery();
  const destinations =
    data && data.length > 0
      ? data
      : initialDestinations && initialDestinations.length > 0
        ? initialDestinations
        : SEED_FEATURED_DESTINATIONS;

  return (
    <section className="overflow-visible bg-[#F7F5E9] py-20 lg:py-24">
      <div className="section-container">
        <SectionHeading
          title={
            <>
              Places worth travelling <em className="italic">for</em>
            </>
          }
          subtitle="From Sigiriya's sky palace, Ella's mountain bridges, and Yala's wilderness to Kyoto, the Swiss Alps, and the turquoise Maldives."
          actionHref="/sri-lanka-tours"
          actionLabel="All Sri Lanka tours"
        />

        <div className="mt-12 grid gap-x-5 gap-y-8 overflow-visible sm:grid-cols-2 lg:grid-cols-12">
          {destinations.map((item, idx) => {
            const isLarge = item.is_large || (idx === 0 && destinations.length >= 5);
            const spanClass = isLarge
              ? "sm:col-span-2 lg:col-span-6 lg:row-span-2"
              : "lg:col-span-3";
            const sizes = isLarge
              ? "(max-width: 1024px) 100vw, 50vw"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw";

            return (
              <div key={item.slug || item.id} className={`${spanClass} overflow-visible`}>
                <PopOutDestinationCard
                  href={safeInternalHref(item.href, "/sri-lanka-tours")}
                  title={item.name}
                  badge={item.region}
                  subtitle={item.highlight}
                  actionLabel="Explore destination"
                  bgImageUrl={item.bg_image_url}
                  subjectImageUrl={item.subject_image_url}
                  size={isLarge ? "large" : "medium"}
                  sizes={sizes}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
