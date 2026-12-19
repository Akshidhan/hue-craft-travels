import Link from "next/link";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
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
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E3D9C8] bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link
        href={`/tours/${tour.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-[#0B3B2E]"
      >
        <img
          src={coverImage}
          alt={tour.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B3B2E]/70 via-transparent to-transparent" />
        <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
          <span className="rounded-full bg-[#0B3B2E]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#FAF7F2] backdrop-blur-sm">
            {badgeLabel}
          </span>
        </div>
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs font-medium text-[#FAF7F2]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#C6973F]" />
            {tour.destination}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-0.5 backdrop-blur-xs">
            <Calendar className="h-3 w-3 text-[#C6973F]" />
            {tour.duration_days}D / {tour.duration_nights}N
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap gap-1.5">
          {tour.categories.slice(0, 2).map((cat) => (
            <span
              key={cat}
              className="rounded-md bg-[#FAF7F2] px-2.5 py-0.5 text-[11px] font-medium text-[#4E5D57]"
            >
              {cat}
            </span>
          ))}
        </div>

        <Link href={`/tours/${tour.slug}`}>
          <h3 className="mt-2.5 font-display text-2xl font-semibold leading-snug text-[#0B3B2E] transition group-hover:text-[#125442]">
            {tour.title}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4E5D57]">
          {tour.accommodation_summary}
        </p>

        <div className="mt-auto flex items-end justify-between border-t border-[#F1EAE0] pt-4">
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#4E5D57]">
              Starting From
            </span>
            <span className="text-lg font-bold text-[#0B3B2E]">
              {formatCurrency(tour.starting_price, tour.currency)}
            </span>
          </div>
          <Link
            href={`/tours/${tour.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0B3B2E] px-4 py-2 text-xs font-semibold text-[#FAF7F2] transition hover:bg-[#125442]"
          >
            Explore
            <ArrowUpRight className="h-3.5 w-3.5 text-[#C6973F]" />
          </Link>
        </div>
      </div>
    </article>
  );
}
