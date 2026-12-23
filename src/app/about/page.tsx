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
  title: "About us",
  description:
    "Meet elsewhere Travels & Tours in Colombo, Sri Lanka — specialists in private Sri Lanka tours, trips abroad, 22-country visa help & private vehicles.",
  path: "/about",
  image: "/images/sri-lanka-culture.jpg",
  imageAlt: "elsewhere Travels & Tours Sri Lanka heritage",
});

export default function AboutPage() {
  return (
    <SiteShell>
      <HeroChoreography>
        <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#F7F5E9]">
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
                { label: "About us", href: "/about" },
              ]}
            />
            <p
              data-hero-support
              className="text-[15px] font-medium text-[#E3B85C]"
            >
              Our story &amp; craft
            </p>
            <h1
              data-hero-lead
              className="mt-2 font-display text-[44px] font-normal leading-[1.04] sm:text-[64px] lg:text-[76px]"
            >
              {siteConfig.brandName}
            </h1>
            <p
              data-hero-support
              className="mt-3 font-display text-2xl font-normal italic text-[#E3B85C] sm:text-3xl"
            >
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>
          </div>
        </section>
      </HeroChoreography>

      <section className="section-container space-y-16 py-20">
        <ScrollReveal className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <p className="text-[14px] font-medium text-[#0B3B2E]">Who we are</p>
            <h2 className="font-display text-[34px] font-normal leading-[1.08] text-[#0B3B2E] sm:text-[44px] lg:text-[52px]">
              One Colombo team for journeys{" "}
              <em className="italic">everywhere</em>
            </h2>
            <p className="text-[17px] leading-relaxed text-[#14231C]/85">
              Founded in Sri Lanka, <strong>{siteConfig.brandName}</strong>{" "}
              brings together international travel standards with genuine Sri
              Lankan warmth, clear pricing, and local insider access.
            </p>
            <p className="text-[17px] leading-relaxed text-[#14231C]/85">
              We guide Sri Lankan travellers across global destinations — with
              visa checklists, flight ticketing, and curated holidays — while
              welcoming visitors from around the world to meet the real Sri
              Lanka.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#C9D6CE] bg-[#0B3B2E] shadow-lg lg:col-span-6">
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
              title: "Dual expertise",
              text: "Dedicated Sri Lanka inbound, local island breaks, and international outbound specialists.",
            },
            {
              icon: ShieldCheck,
              title: "Honest & compliant",
              text: "Clear visa checklists anchored in official embassy sources and supplier-confirmed vehicles.",
            },
            {
              icon: HeartHandshake,
              title: "Community first",
              text: "Small local experiences that channel tourism income directly into Sri Lankan village families.",
            },
            {
              icon: Compass,
              title: "Personal care",
              text: "One dedicated specialist stays with you on WhatsApp from first idea to flight home.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#C9D6CE] bg-white p-6"
              >
                <Icon className="h-6 w-6 text-[#0B3B2E]" aria-hidden="true" />
                <h3 className="mt-4 font-sans text-[22px] font-bold text-[#0B3B2E]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#14231C]/80">
                  {item.text}
                </p>
              </div>
            );
          })}
        </StaggerGrid>

        <ScrollReveal className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-[#0B3B2E] p-8 text-[#F7F5E9] sm:flex-row sm:p-12">
          <div>
            <h2 className="font-display text-[34px] font-normal leading-[1.08] sm:text-[44px]">
              So, <em className="italic text-[#E3B85C]">where else?</em>
            </h2>
            <p className="mt-2 text-[17px] text-[#F7F5E9]/85">
              Tell us your idea and our Colombo team will plan the rest.
            </p>
          </div>
          <Link href="/customise-trip" className="btn-special shrink-0">
            Plan my trip <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
