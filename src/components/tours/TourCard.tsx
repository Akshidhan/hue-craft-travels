import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";
import type { TourPackage } from "@/types/domain";
import { formatCurrency } from "@/lib/utils";

interface TourCardProps {
  tour: TourPackage;
}

export function TourCard({ tour }: TourCardProps) {
  const coverImage = tour.images?.[0] || "/images/hero-sri-lanka.jpg";
  const badgeLabel =
    tour.tour_type === "international"
      ? "International"
      : tour.tour_type === "inbound"
        ? "Sri Lanka Inbound"
        : "Domestic (LKR)";

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E3D9C8] bg-white transition-colors hover:border-[#C6973F] focus-within:border-[#0B3B2E]">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#0B3B2E]">
        <Image
          src={coverImage}
          alt={`${tour.title} — ${tour.destination} ${badgeLabel.toLowerCase()} tour`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="hover-zoom-img object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#082B21]/75 via-transparent to-transparent" />
        <span className="absolute left-3.5 top-3.5 rounded-full bg-[#0B3B2E]/90 px-3 py-1 text-xs font-medium text-[#FAF7F2]">
          {badgeLabel}
        </span>
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs font-medium text-[#FAF7F2]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#E0B764]" aria-hidden="true" />
            {tour.destination}
          </span>
          <span className="tabular-nums inline-flex items-center gap-1 rounded-full bg-[#082B21]/80 px-2.5 py-0.5">
            <Calendar className="h-3 w-3 text-[#E0B764]" aria-hidden="true" />
            {tour.duration_days}D / {tour.duration_nights}N
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-[#4E5D57]">
          {tour.categories.slice(0, 2).join(", ")}
        </p>

        <h3 className="mt-1.5 font-display text-2xl font-semibold leading-snug text-[#0B3B2E] transition-colors group-hover:text-[#125442]">
          <Link
            href={`/tours/${tour.slug}`}
            className="after:absolute after:inset-0"
          >
            {tour.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4E5D57]">
          {tour.accommodation_summary}
        </p>

        <div className="mt-auto flex items-end justify-between border-t border-[#F1EAE0] pt-4">
          <div>
            <span className="block text-xs text-[#4E5D57]">Starting from</span>
            <span className="tabular-nums text-lg font-bold text-[#0B3B2E]">
              {formatCurrency(tour.starting_price, tour.currency)}
            </span>
          </div>
          <span
            aria-hidden="true"
            className="press-feedback inline-flex min-h-11 items-center rounded-full bg-[#0B3B2E] px-4 py-2 text-xs font-semibold text-[#FAF7F2] group-hover:bg-[#125442]"
          >
            View itinerary
          </span>
        </div>
      </div>
    </article>
  );
}
