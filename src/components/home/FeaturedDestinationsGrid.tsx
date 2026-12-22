import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StaggerGrid } from "@/components/motion/MotionPrimitives";
import { SRI_LANKA_DESTINATIONS } from "@/data/tours";

const FEATURED_SHOWCASE = [
  {
    ...SRI_LANKA_DESTINATIONS[2], // Sigiriya
    href: "/sri-lanka-tours",
    span: "lg:col-span-6 lg:row-span-2",
    sizes: "(max-width: 1024px) 100vw, 50vw",
  },
  {
    ...SRI_LANKA_DESTINATIONS[4], // Ella
    href: "/sri-lanka-tours",
    span: "lg:col-span-3",
    sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw",
  },
  {
    ...SRI_LANKA_DESTINATIONS[8], // Yala
    href: "/sri-lanka-tours",
    span: "lg:col-span-3",
    sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw",
  },
  {
    name: "Japan & Europe",
    region: "International",
    highlight: "Cherry blossom Kyoto, Swiss Alps & Parisian charm",
    image: "/images/intl-japan.jpg",
    href: "/international-tours",
    span: "lg:col-span-3",
    sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw",
  },
  {
    name: "Maldives & Dubai",
    region: "International",
    highlight: "Overwater lagoons, desert safaris & skyline stays",
    image: "/images/intl-dubai-maldives.jpg",
    href: "/international-tours",
    span: "lg:col-span-3",
    sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw",
  },
];

export function FeaturedDestinationsGrid() {
  return (
    <section className="bg-[#FAF7F2] py-20">
      <div className="section-container">
        <SectionHeading
          eyebrow="Featured Destinations"
          title="Iconic Places Across Sri Lanka & The World"
          subtitle="From Sigiriya's sky palace, Ella's mountain bridges, and Yala's wilderness to Kyoto, the Swiss Alps, and the turquoise Maldives."
          actionHref="/sri-lanka-tours"
          actionLabel="All Sri Lanka Tours"
        />

        <StaggerGrid className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2">
          {FEATURED_SHOWCASE.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`group relative min-h-[240px] overflow-hidden rounded-2xl bg-[#0B3B2E] ${item.span}`}
            >
              <Image
                src={item.image}
                alt=""
                fill
                sizes={item.sizes}
                className="hover-zoom-img object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#082B21]/92 via-[#082B21]/30 to-transparent transition-opacity group-hover:opacity-95" />
              <div className="absolute bottom-5 left-5 right-5 text-[#FAF7F2]">
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#E0B764]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.region}
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs text-[#FAF7F2]/85">
                  {item.highlight}
                </p>
              </div>
            </Link>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
