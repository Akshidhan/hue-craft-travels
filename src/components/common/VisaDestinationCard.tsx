import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

export interface VisaDestinationCardProps {
  href: string;
  title: string;
  badge: string;
  topRightTag?: string;
  subtitle: string;
  actionLabel?: string;
  imageUrl: string;
  sizes?: string;
  className?: string;
}

/**
 * Clean editorial Visa card where country name, processing info, and CTA sit
 * cleanly BELOW the photograph — never overlapping the destination landmarks.
 */
export function VisaDestinationCard({
  href,
  title,
  badge,
  topRightTag,
  subtitle,
  actionLabel = "View checklist & guide",
  imageUrl,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw",
  className,
}: VisaDestinationCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "hover-card-subtle group flex h-full flex-col overflow-hidden rounded-2xl border border-[#C9D6CE] bg-white transition-colors hover:border-[#0B3B2E] focus-visible:rounded-2xl",
        className
      )}
    >
      {/* Clean unobstructed destination photo */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B3B2E]">
        <Image
          src={imageUrl}
          alt={`${title} (${badge}) — official visa guide`}
          fill
          sizes={sizes}
          className="hover-zoom-img object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0B3B2E]/50 to-transparent"
        />
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#0B3B2E]/85 px-2.5 py-1 text-xs font-medium text-[#E3B85C] backdrop-blur-xs">
            <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
            {badge}
          </span>
          {topRightTag && (
            <span className="rounded-md bg-[#0B3B2E]/85 px-2 py-0.5 font-mono text-xs font-bold tracking-wider text-[#F7F5E9] backdrop-blur-xs">
              {topRightTag}
            </span>
          )}
        </div>
      </div>

      {/* Crisp typography BELOW the image for effortless reading */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-sans text-[20px] font-bold leading-snug text-[#0B3B2E]">
          {title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-[#14231C]/75">
          {subtitle}
        </p>
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-[14px] font-semibold text-[#0B3B2E] underline-offset-4 group-hover:underline">
          {actionLabel}
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
