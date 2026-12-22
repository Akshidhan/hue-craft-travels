import Link from "next/link";
import {
  FileCheck2,
  Globe2,
  Palmtree,
  Plane,
} from "lucide-react";
import {
  ScrollReveal,
  StaggerGrid,
} from "@/components/motion/MotionPrimitives";

interface CompanyIntroSectionProps {
  visaCountryCount?: number;
}

export function CompanyIntroSection({
  visaCountryCount = 22,
}: CompanyIntroSectionProps) {
  const pillars = [
    {
      icon: Palmtree,
      title: "Sri Lanka Inbound Tours",
      text: "Tailor-made cultural, wildlife, tea country, wellness, and luxury holidays for international visitors.",
      href: "/sri-lanka-tours",
    },
    {
      icon: Globe2,
      title: "Global Outbound Holidays",
      text: "Coordinated tours to Japan, Europe, Australia, Dubai, Maldives, Singapore, Thailand, and India.",
      href: "/international-tours",
    },
    {
      icon: FileCheck2,
      title: `${visaCountryCount}-Country Visa Desk`,
      text: "Transparent checklists, official embassy links, and compliant application preparation across 4 regions.",
      href: "/visa-services",
    },
    {
      icon: Plane,
      title: "Flights, Hotels & Fleet",
      text: "Dedicated ticketing desk, curated stays from villas to homestays, and vetted chauffeur-driven vehicles.",
      href: "/flights",
    },
  ];

  return (
    <section className="border-b border-[#E3D9C8] bg-[#FAF7F2] py-20">
      <div className="section-container">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-5">
            <p className="text-sm font-medium text-[#73531C]">
              One Travel Desk
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold leading-[1.1] text-[#0B3B2E] sm:text-5xl">
              Inbound &amp; Outbound Travel From One Colombo Desk
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#4E5D57] sm:text-base">
              Whether you are a Sri Lankan family exploring Tokyo, an overseas
              couple visiting Ceylon&apos;s misty tea hills and leopards, or a
              Colombo company organising a weekend retreat,{" "}
              <strong className="font-semibold text-[#0B3B2E]">
                Hue Craft Travels &amp; Tourism
              </strong>{" "}
              handles stays, fleet, ticketing, and visas through one accountable
              team.
            </p>
            <div className="mt-7">
              <Link
                href="/about"
                className="press-feedback inline-flex min-h-11 items-center justify-center rounded-full bg-[#0B3B2E] px-6 py-3 text-sm font-semibold text-[#FAF7F2] hover:bg-[#125442]"
              >
                Our Story &amp; Standards
              </Link>
            </div>
          </ScrollReveal>

          <StaggerGrid className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-7">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group border-t border-[#E3D9C8] pt-5 transition-colors hover:border-[#0B3B2E]"
                >
                  <div className="flex items-center gap-2.5 text-[#0B3B2E]">
                    <Icon className="h-4 w-4 shrink-0 text-[#73531C]" aria-hidden="true" />
                    <h3 className="font-display text-2xl font-semibold text-[#0B3B2E] transition-colors group-hover:text-[#125442]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4E5D57]">
                    {item.text}
                  </p>
                </Link>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
