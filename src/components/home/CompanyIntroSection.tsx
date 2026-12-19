import Link from "next/link";
import {
  ArrowRight,
  CarFront,
  FileCheck2,
  Globe2,
  Hotel,
  Palmtree,
  Plane,
} from "lucide-react";

const PILLARS = [
  {
    icon: Palmtree,
    title: "Sri Lanka Inbound Mastery",
    text: "Tailor-made cultural, wildlife, tea country, wellness, and luxury holidays for international visitors.",
    href: "/sri-lanka-tours",
  },
  {
    icon: Globe2,
    title: "Global Outbound Holidays",
    text: "Seamless international tours to Japan, Europe, Australia, Dubai, Maldives, Singapore, Thailand & India.",
    href: "/international-tours",
  },
  {
    icon: FileCheck2,
    title: "22-Country Visa Desk",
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

export function CompanyIntroSection() {
  return (
    <section className="border-b border-[#E3D9C8] bg-[#FAF7F2] py-20">
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C6973F]">
              One Complete Travel Platform
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.1] text-[#0B3B2E] sm:text-5xl">
              Every Journey, Crafted With Precision From Sri Lanka
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#4E5D57] sm:text-base">
              Whether you are a Sri Lankan family exploring Tokyo, an overseas
              couple dreaming of Ceylon&apos;s misty tea hills and leopards, or a
              Colombo company organising a weekend retreat,{" "}
              <strong className="text-[#0B3B2E]">
                Hue Craft Travels &amp; Tourism
              </strong>{" "}
              brings every travel requirement together under one accountable,
              customer-first roof.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#0B3B2E] px-6 py-3 text-sm font-semibold text-[#FAF7F2] transition hover:bg-[#125442]"
              >
                Our Story &amp; Standards
                <ArrowRight className="h-4 w-4 text-[#C6973F]" />
              </Link>
              <div className="flex items-center gap-3 text-xs font-medium text-[#4E5D57]">
                <span className="inline-flex items-center gap-1">
                  <Hotel className="h-3.5 w-3.5 text-[#C6973F]" /> Stays
                </span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <CarFront className="h-3.5 w-3.5 text-[#C6973F]" /> Fleet
                </span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <FileCheck2 className="h-3.5 w-3.5 text-[#C6973F]" /> Visas
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group rounded-2xl border border-[#E3D9C8] bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#C6973F] hover:shadow-md"
                >
                  <div className="inline-flex rounded-xl bg-[#E6F0EC] p-3 text-[#0B3B2E] transition group-hover:bg-[#0B3B2E] group-hover:text-[#E0B764]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-[#0B3B2E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4E5D57]">
                    {item.text}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
