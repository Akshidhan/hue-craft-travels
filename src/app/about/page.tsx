import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Globe2,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { RelatedServicesStrip } from "@/components/common/RelatedServicesStrip";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  HeroChoreography,
  ScrollReveal,
  StaggerGrid,
} from "@/components/motion/MotionPrimitives";
import { siteConfig } from "@/i18n/en";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Meet Hue Craft Travels & Tourism in Colombo, Sri Lanka — specialists in Sri Lanka inbound journeys, global holidays, 22-country visa support & private fleets.",
  path: "/about",
  image: "/images/sri-lanka-culture.jpg",
  imageAlt: "Hue Craft Travels & Tourism Sri Lanka heritage",
});

export default function AboutPage() {
  return (
    <SiteShell>
      <HeroChoreography>
        <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#FAF7F2]">
          <div data-hero-bg className="absolute inset-0">
            <Image
              src="/images/sri-lanka-culture.jpg"
              alt=""
              fill
              preload
              sizes="100vw"
              className="object-cover opacity-30"
            />
          </div>
          <div className="section-container relative z-10 max-w-3xl">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
              ]}
            />
            <p
              data-hero-support
              className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E0B764]"
            >
              Our Brand &amp; Vision
            </p>
            <h1
              data-hero-lead
              className="mt-3 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl"
            >
              {siteConfig.brandName}
            </h1>
            <p
              data-hero-support
              className="mt-3 font-display text-2xl italic text-[#E0B764]"
            >
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>
          </div>
        </section>
      </HeroChoreography>

      <section className="section-container space-y-16 py-16">
        <ScrollReveal className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6973F]">
              Who We Are
            </p>
            <h2 className="font-display text-4xl font-semibold text-[#0B3B2E]">
              A Complete Travel Service Platform — Not an Ordinary Agency
            </h2>
            <p className="text-sm leading-relaxed text-[#4E5D57] sm:text-base">
              Founded in Sri Lanka, <strong>{siteConfig.brandName}</strong> was
              created with a clear purpose: to unite international standards of
              service with genuine Sri Lankan warmth, reliability, and insider
              access.
            </p>
            <p className="text-sm leading-relaxed text-[#4E5D57] sm:text-base">
              We serve two interconnected worlds with equal care — guiding Sri
              Lankan residents seamlessly across global destinations (with visa
              documentation support, flight ticketing, and curated holidays)
              while welcoming foreign visitors to experience the authentic
              culture, wilderness, tea country, and rural communities of Sri
              Lanka.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#E3D9C8] bg-[#0B3B2E] shadow-lg lg:col-span-6">
            <Image
              src="/images/sri-lanka-tea.jpg"
              alt="Misty emerald Ceylon tea estates in Sri Lanka's central highlands"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </ScrollReveal>

        <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Globe2,
              title: "Dual Expertise",
              text: "Dedicated Sri Lanka Inbound, Sri Lanka Domestic (LKR), and Global Outbound specialists.",
            },
            {
              icon: ShieldCheck,
              title: "Ethical & Compliant",
              text: "Honest visa guidance anchored in official embassy sources and supplier-confirmed fleet commitments.",
            },
            {
              icon: HeartHandshake,
              title: "Community First",
              text: "Through Discover Sri Lanka Differently, we channel tourism revenue directly into rural Sri Lankan families.",
            },
            {
              icon: Compass,
              title: "Built to Grow With You",
              text: "Modern booking management with personal human care — engineered for international scale.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E3D9C8] bg-white p-6"
              >
                <Icon className="h-6 w-6 text-[#C6973F]" aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl font-semibold text-[#0B3B2E]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4E5D57]">
                  {item.text}
                </p>
              </div>
            );
          })}
        </StaggerGrid>

        <ScrollReveal className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-[#0B3B2E] p-8 text-[#FAF7F2] sm:flex-row sm:p-10">
          <div>
            <h2 className="font-display text-3xl font-semibold">
              Ready to Craft Your Next Journey?
            </h2>
            <p className="mt-1 text-sm text-[#FAF7F2]/80">
              Speak directly with our Colombo travel specialists today.
            </p>
          </div>
          <Link
            href="/customise-trip"
            className="press-feedback inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-[#C6973F] px-6 py-3.5 text-sm font-bold text-[#0B3B2E] hover:bg-[#d8aa50]"
          >
            Plan My Trip <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </ScrollReveal>
      </section>

      <RelatedServicesStrip
        paths={[
          "/sri-lanka-tours",
          "/international-tours",
          "/visa-services",
          "/experiences",
        ]}
      />
    </SiteShell>
  );
}
