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
        <section className="relative overflow-hidden bg-forest py-20 text-cream">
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
              className="text-body-sm font-medium text-sun-gold"
            >
              Our story &amp; craft
            </p>
            <h1
              data-hero-lead
              className="mt-2 font-display text-display-sm font-normal leading-display sm:text-display-xl lg:text-display-hero"
            >
              {siteConfig.brandName}
            </h1>
            <p
              data-hero-support
              className="mt-3 font-display text-2xl font-normal italic text-sun-gold sm:text-3xl"
            >
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>
          </div>
        </section>
      </HeroChoreography>

      <section className="section-container space-y-16 py-20">
        <ScrollReveal className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <p className="text-sm font-medium text-forest">Who we are</p>
            <h2 className="font-display text-heading font-normal leading-heading text-forest sm:text-display-sm lg:text-display-md">
              One Colombo team for journeys{" "}
              <em className="italic">everywhere</em>
            </h2>
            <p className="text-body leading-relaxed text-ink/85">
              Founded in Sri Lanka, <strong>{siteConfig.brandName}</strong>{" "}
              brings together international travel standards with genuine Sri
              Lankan warmth, clear pricing, and local insider access.
            </p>
            <p className="text-body leading-relaxed text-ink/85">
              We guide Sri Lankan travellers across global destinations — with
              visa checklists, flight ticketing, and curated holidays — while
              welcoming visitors from around the world to meet the real Sri
              Lanka.
            </p>
          </div>
          <div className="relative aspect-4/3 overflow-hidden rounded-3xl border border-sage-border bg-forest shadow-lg lg:col-span-6">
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
                className="rounded-2xl border border-sage-border bg-white p-6"
              >
                <Icon className="h-6 w-6 text-forest" aria-hidden="true" />
                <h3 className="mt-4 font-sans text-card font-bold text-forest">
                  {item.title}
                </h3>
                <p className="mt-2 text-body-sm leading-relaxed text-ink/80">
                  {item.text}
                </p>
              </div>
            );
          })}
        </StaggerGrid>

        <ScrollReveal className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-forest p-8 text-cream sm:flex-row sm:p-12">
          <div>
            <h2 className="font-display text-heading font-normal leading-heading sm:text-display-sm">
              So, <em className="italic text-sun-gold">where else?</em>
            </h2>
            <p className="mt-2 text-body text-cream/85">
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
