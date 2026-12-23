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
    label: "Sri Lanka Inbound Tours",
    description: "Tailored cultural, wildlife, tea country & coastal island itineraries.",
  },
  "/international-tours": {
    href: "/international-tours",
    label: "International Tour Packages",
    description: "Curated holidays from Sri Lanka to Japan, Europe, Dubai, Maldives & more.",
  },
  "/domestic-tours": {
    href: "/domestic-tours",
    label: "Domestic Sri Lanka Tours (LKR)",
    description: "Family, honeymoon, weekend & corporate breaks priced in LKR.",
  },
  "/visa-services": {
    href: "/visa-services",
    label: "22-Country Visa Assistance",
    description: "Document checklists, embassy links & pre-submission guidance.",
  },
  "/flights": {
    href: "/flights",
    label: "International Flight Ticketing",
    description: "One-way, return & multi-city fare quotes from our Colombo desk.",
  },
  "/vehicles": {
    href: "/vehicles",
    label: "Chauffeur Vehicle Rental",
    description: "Cars, SUVs, KDH vans, minibuses & 24/7 airport transfers.",
  },
  "/hotels": {
    href: "/hotels",
    label: "Hotels & Private Villas",
    description: "Handpicked resorts, boutique stays & homestays across Sri Lanka.",
  },
  "/experiences": {
    href: "/experiences",
    label: "Discover Sri Lanka Differently",
    description: "Ceylon cinnamon artisans, village cooking & authentic local trails.",
  },
  "/customise-trip": {
    href: "/customise-trip",
    label: "Customise Your Trip",
    description: "Build a bespoke multi-service itinerary & receive a written quote.",
  },
};

export function RelatedServicesStrip({
  heading = "Complete Your Journey With Hue Craft",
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
      aria-label="Related Hue Craft travel services"
      className="border-t border-[#E3D9C8] bg-[#FAF7F2] py-14"
    >
      <div className="section-container">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#73531C]">
          Continue Exploring
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-[#0B3B2E] sm:text-3xl">
          {heading}
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex min-h-11 flex-col justify-between rounded-2xl border border-[#E3D9C8] bg-white p-5 transition-colors hover:border-[#0B3B2E]"
            >
              <div>
                <h3 className="font-display text-xl font-semibold text-[#0B3B2E] group-hover:text-[#125442]">
                  {item.label}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4E5D57]">
                  {item.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0B3B2E]">
                Explore{" "}
                <ArrowRight
                  className="h-3.5 w-3.5 text-[#C6973F] transition-transform group-hover:translate-x-0.5"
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
