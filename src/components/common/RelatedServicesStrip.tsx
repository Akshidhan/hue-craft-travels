import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface RelatedServiceLink {
  href: string;
  label: string;
  description: string;
}

const ALL_SERVICE_LINKS: Record<string, RelatedServiceLink> = {
  "/sri-lanka-tours": {
    href: "/sri-lanka-tours",
    label: "Sri Lanka tours",
    description: "Private trips across hills, beaches, culture and wildlife.",
  },
  "/international-tours": {
    href: "/international-tours",
    label: "Trips abroad",
    description: "Curated holidays to Japan, Europe, Dubai, Maldives & more.",
  },
  "/domestic-tours": {
    href: "/domestic-tours",
    label: "Local tours",
    description: "Family, honeymoon, weekend & corporate island breaks.",
  },
  "/visa-services": {
    href: "/visa-services",
    label: "Visa help (22 countries)",
    description: "Clear checklists, embassy links & careful form checks.",
  },
  "/flights": {
    href: "/flights",
    label: "Flight booking",
    description: "One-way, return & multi-city fare quotes from our Colombo desk.",
  },
  "/vehicles": {
    href: "/vehicles",
    label: "Cars and vans",
    description: "Hybrid cars, SUVs, KDH vans, minibuses & airport transfers.",
  },
  "/hotels": {
    href: "/hotels",
    label: "Hotels & stays",
    description: "Handpicked resorts, boutique stays & homestays across Sri Lanka.",
  },
  "/experiences": {
    href: "/experiences",
    label: "Local experiences",
    description: "Tea estate walks, village cooking & authentic local trails.",
  },
  "/customise-trip": {
    href: "/customise-trip",
    label: "Plan my trip",
    description: "Tell us your idea and receive a day-by-day route and clear quote.",
  },
};

export function RelatedServicesStrip({
  heading = "More ways to travel with elsewhere",
  paths,
}: {
  heading?: string;
  paths: string[];
}) {
  const links = paths
    .map((p) => ALL_SERVICE_LINKS[p])
    .filter((item): item is RelatedServiceLink => Boolean(item));

  if (links.length === 0) return null;

  return (
    <aside
      aria-label="Related elsewhere travel services"
      className="border-t border-[#C9D6CE] bg-[#F7F5E9] py-16"
    >
      <div className="section-container">
        <p className="text-[14px] font-medium text-[#0B3B2E]">
          Continue exploring
        </p>
        <h2 className="mt-1.5 font-display text-[34px] font-normal leading-[1.1] text-[#0B3B2E] sm:text-[42px]">
          {heading}
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover-card-subtle group flex min-h-11 flex-col justify-between rounded-2xl border border-[#C9D6CE] bg-white p-6 transition-colors hover:border-[#0B3B2E]"
            >
              <div>
                <h3 className="font-sans text-[22px] font-bold leading-snug text-[#0B3B2E]">
                  {item.label}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#14231C]/75">
                  {item.description}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0B3B2E]">
                Explore{" "}
                <ArrowRight
                  className="h-4 w-4 text-[#0B3B2E] transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
