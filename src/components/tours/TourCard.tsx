import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";
import { PriceDisplay } from "@/components/common/PriceDisplay";
import type { TourPackage } from "@/types/domain";

interface TourCardProps {
  tour: TourPackage;
}

export function TourCard({ tour }: TourCardProps) {
  const coverImage = tour.images?.[0] || "/images/hero-sri-lanka.jpg";
  const badgeLabel =
    tour.tour_type === "international"
      ? "Trip abroad"
      : tour.tour_type === "inbound"
        ? "Sri Lanka"
        : "Local break";

  return (
    <article className="hover-card-subtle group relative flex flex-col overflow-hidden rounded-2xl border border-sage-border bg-white transition-colors hover:border-forest focus-within:border-forest">
      <div className="relative aspect-16/10 overflow-hidden bg-forest">
        <Image
          src={coverImage}
          alt={`${tour.title} — ${tour.destination} ${badgeLabel.toLowerCase()} tour`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="hover-zoom-img object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest/75 via-transparent to-transparent" />
        <span className="absolute left-3.5 top-3.5 rounded-full bg-forest/90 px-3 py-1 text-xs font-medium text-cream">
          {badgeLabel}
        </span>
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs font-medium text-cream">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-sun-gold" aria-hidden="true" />
            {tour.destination}
          </span>
          <span className="tabular-nums inline-flex items-center gap-1 rounded-full bg-forest/85 px-2.5 py-0.5">
            <Calendar className="h-3 w-3 text-sun-gold" aria-hidden="true" />
            {tour.duration_days} {tour.duration_days === 1 ? "day" : "days"}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm text-ink/70">
          {tour.categories.slice(0, 2).join(" · ")}
        </p>

        <h3 className="mt-1.5 font-sans text-card font-bold leading-snug text-forest">
          <Link
            href={`/tours/${tour.slug}`}
            className="after:absolute after:inset-0"
          >
            {tour.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/75">
          {tour.accommodation_summary}
        </p>

        <div className="mt-auto flex items-end justify-between border-t border-sage pt-4">
          <div>
            <span className="block text-sm text-ink/70">From</span>
            <PriceDisplay
              amount={tour.starting_price}
              baseCurrency={tour.currency}
              fixed={tour.tour_type === "domestic"}
              className="font-sans text-xl font-bold text-forest"
            />
          </div>
          <span
            aria-hidden="true"
            className="press-feedback inline-flex min-h-11 items-center rounded-full border border-forest px-5 py-2 text-sm font-semibold text-forest group-hover:bg-forest group-hover:text-cream"
          >
            See the trip
          </span>
        </div>
      </div>
    </article>
  );
}
