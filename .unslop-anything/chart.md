# Chart

Stack: Next.js 16.5.3 (App Router), React 19.3.1, TypeScript, Tailwind CSS v4, TanStack Query v5, Supabase (@supabase/ssr)
Platforms: web (375, 768, 1280, 1920 px; light theme only for v1)
Visits: on

## Top tasks
1. Evaluate Hue Craft Travels & Tourism and submit a quick holiday, visa, flight, hotel, or vehicle enquiry (`/`)
2. Build and submit a personalised 4-step bespoke trip brief (`/customise-trip`)
3. Explore 22 country visa checklists (`/visa-services`) or International, Sri Lanka Inbound, and Domestic LKR tours (`/international-tours`, `/sri-lanka-tours`, `/domestic-tours`)

## Users and context
Sri Lankan residents (often browsing one-handed on mobile, WhatsApp-first, comparing LKR domestic or USD outbound/visa options) and international travellers researching Sri Lanka holidays across desktop and mobile.

## Brand
- Color: Deep Ceylon Emerald `#0B3B2E` & `#125442`, Warm Ivory/Sand `#FAF7F2` & `#F1EAE0`, Sand Border `#E3D9C8`, Antique Ceylon Gold `#C6973F` & `#E0B764`, Terracotta `#B45B3E`, Slate Ink `#17211E` & `#4E5D57` (`src/app/globals.css`)
- Type: `Cormorant Garamond` (`--font-display`) for display headings; `Plus Jakarta Sans` (`--font-sans`) for UI, forms, and body copy (`src/app/layout.tsx`)
- Keep: Custom geometric lotus-compass SVG emblem and `"Hue Craft / Travels & Tourism"` wordmark lockup (`src/components/brand/Logo.tsx`); verbatim business tagline `"Discover More. Travel Better. Experience Differently."` (`src/i18n/en.ts`)
- Style: none

## Accepted
- `light-theme-only`: v1 ships light theme only (no dark-mode requirement), owner, 2026-12-22
- `staccato-slogan` (brand tagline only): `"Discover More. Travel Better. Experience Differently."` comes verbatim from business requirements, owner, 2026-12-22
- `tracked-caps-label` (`src/components/brand/Logo.tsx:66` wordmark only): Intentional logo subtitle lockup (not waived on section eyebrows), owner, 2026-12-22
- `placeholder-content` (staging testimonials only): Sample testimonials may stay during pre-launch staging only when explicitly labeled as sample/preview content until real reviews exist, owner, 2026-12-22
- Dependency cleanup pre-approved: Unused `framer-motion` (`package.json:18`) may be removed during `treat`, owner, 2026-12-22
- Homepage tour rows: International, Sri Lanka Inbound, and Domestic LKR tours must all appear on `/`; layout choice (separate bands vs. single tabbed switcher) remains open to confirm before editing, owner, 2026-12-22

## Off limits
- All 12 public navigation routes (`/`, `/about`, `/visa-services`, `/flights`, `/international-tours`, `/sri-lanka-tours`, `/domestic-tours`, `/vehicles`, `/hotels`, `/experiences`, `/customise-trip`, `/contact`): Required by business specification; do not drop or rename routes
- Visa non-guarantee legal compliance disclaimer (`siteConfig.legal.visaDisclaimer`) and supplier-confirmed vehicle availability rule (`supplier_confirmed_available`): Strict legal and operational rules; never weaken or hide
- Staff Admin CRM/CMS (`/admin/**`): Separate app scope — keep untouched during marketing-site treatments and review `/admin` on its own
