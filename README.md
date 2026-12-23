# elsewhere Travels & Tours — Technical Documentation

Full-stack travel & tourism web platform and internal CRM/CMS for **elsewhere Travels & Tours** (*"Travel differently. Go elsewhere."*).

---

## 1. Tech Stack

| Layer | Technology |
| --- | --- |
| **Framework** | Next.js 16.5.3 (App Router, Turbopack, `src/proxy.ts` network proxy) |
| **UI & Styling** | React 19.3.1, TypeScript 7.1.2, Tailwind CSS v4.3.5, Lucide React |
| **Brand Palette (7 Tokens)** | Forest green `#0B3B2E`, Gold `#C6923C`, Sun gold `#E3B85C` (on dark green only), Cream `#F7F5E9`, Sage `#DCE6DF`, Ink `#14231C`, White `#FFFFFF` |
| **Typography** | Self-hosted fonts via `next/font/local` (`Instrument Serif` Regular 400 + Italic 400 display, `Figtree` variable 400–700 UI in `src/app/fonts/`) |
| **Live Currency Conversion** | Server-cached `/api/exchange-rate` (1 h TTL, primary `open.er-api.com`, fallback `jsdelivr currency-api`, static fallback `300`) + `CurrencyProvider` (`USD \| LKR` navbar toggle) |
| **Client Data & Caching** | TanStack Query v5 (`@tanstack/react-query`) with SSR `dehydrate` / `HydrationBoundary` |
| **Motion & Interactions** | GSAP 3.15.1 (`ScrollTrigger`, `matchMedia`, `quickTo`) + composite-only CSS transitions |
| **Database, Auth & Storage** | Supabase (`@supabase/supabase-js`, `@supabase/ssr`, PostgreSQL 17 with RLS, Storage `media` bucket) |
| **Validation & Media** | Zod 4.6.7, Sharp 0.35.6, `@imgly/background-removal-node` 1.4.5 |
| **Email & Analytics** | Resend API (transactional notifications), consent-gated GA4 |
| **Testing** | Vitest 5.1.2 |
| **Hosting** | Netlify (`@netlify/plugin-nextjs`, Node.js 22, pnpm 12) |

---

## 2. System Architecture

```mermaid
flowchart LR
    Visitor["Public Visitor Browser"] -->|"HTTPS + CSP/HSTS"| Proxy["Next.js 16 Proxy (src/proxy.ts)"]
    Staff["Staff / Admin Browser"] -->|"Cookie Session + Same-Origin"| Proxy

    Proxy -->|"Public Pages (ISR 60s)"| PublicApp["App Router Pages + SSR TanStack Query + CurrencyProvider"]
    Proxy -->|"Auth + Role Gate (/admin/**)"| AdminApp["Admin CRM & CMS (/admin)"]
    Proxy -->|"API Routes"| ApiLayer["Route Handlers (/api/*)"]

    PublicApp -->|"Read Published Catalog"| SupaAnon["Supabase Data API (anon + RLS)"]
    PublicApp -->|"GET /api/exchange-rate (1h cache)"| FxApi["Live USD -> LKR Exchange Rate"]
    ApiLayer -->|"POST /api/enquiries & /api/feedback"| RateLimit["Persistent Rate Limit RPC + Admin Client"]
    ApiLayer -->|"GET/POST/PATCH/DELETE /api/admin/*"| StaffGuard["requireStaff() + Zod Allowlists"]
    ApiLayer -->|"POST /api/admin/process-subject"| MediaPipe["Sharp + ONNX Subject Extractor"]

    SupaAnon --> Postgres["Supabase PostgreSQL 17 (14 public tables + RLS)"]
    RateLimit --> Postgres
    RateLimit --> Resend["Resend Email API (HTML-escaped)"]
    StaffGuard --> Postgres
    MediaPipe --> Storage["Supabase Storage (media bucket)"]
    StaffGuard --> Storage
```

### Core Patterns
- **SSR + TanStack Query Hydration:** Public Server Components prefetch published records via `src/lib/data/catalog.ts` (falling back gracefully to typed seed data in `src/data/` if Supabase is unconfigured), hydrate client hooks (`src/hooks/queries/use-catalog.ts`), and refresh on ISR (`revalidate = 60`).
- **Canonical USD Pricing & Live Currency Switching (`src/lib/currency.ts`, `src/components/providers/CurrencyProvider.tsx`):** All tour packages (`starting_price`, `currency = 'USD'`) and vehicles (`daily_rate_usd`) store canonical USD rates edited in `/admin/content`. Visitors toggle `USD | LKR` in the navbar; `<PriceDisplay />` converts live using `/api/exchange-rate` and persists preference in `localStorage` (`elsewhere_currency`), starting in `USD` on SSR for zero hydration mismatch.
- **Next.js 16 Network Proxy (`src/proxy.ts` → `src/lib/supabase/proxy.ts`):** Refreshes Supabase SSR cookies, verifies JWT claims via `supabase.auth.getClaims()`, checks `public.profiles.role` for `/admin/**`, preserves refreshed cookies on redirects, and redirects unauthorized sessions to `/admin/login?reason=unauthorized`.
- **Brand Typography & Motion Discipline:** Instrument Serif is strictly Regular 400 (never bolded, never small UI text); Figtree powers all UI copy, buttons, prices, and subheadings; zero all-caps titles; zero gold text on cream/white surfaces; composite-only `transform`/`opacity` animations with `prefers-reduced-motion: reduce` fallbacks.

---

## 3. Repository Structure

```text
├── next.config.ts                # Security headers (CSP, HSTS, no-store), image domains, serverExternalPackages
├── netlify.toml                  # Build command, publish dir, Node 22, SECRETS_SCAN_OMIT_KEYS
├── .node-version                 # Node 22 runtime pin
├── pnpm-workspace.yaml           # Native build allowlist (sharp, onnxruntime-node)
├── public/
│   ├── brand/                    # Official outlined SVG wordmarks & icon marks (green + cream)
│   └── images/                   # Editorial photography & public/images/popout/ transparent cutouts
├── scripts/
│   └── seed-supabase.ts          # Idempotent catalog seed script
├── supabase/
│   ├── config.jsonc              # Auth, password policy, MFA, session timeout & storage config
│   └── migrations/               # Ordered PostgreSQL schema, RLS, hardening & elsewhere USD/ref migrations
└── src/
    ├── proxy.ts                  # Next.js 16 request proxy entry point
    ├── app/                      # App Router public pages, admin portal, fonts/, icons, OG cards & API routes
    ├── components/
    │   ├── admin/                # AdminShell, SubjectPopUploader
    │   ├── brand/                # Official elsewhere SVG Logo wrapper
    │   ├── common/               # CurrencySwitcher, PriceDisplay, PopOutDestinationCard, QuickEnquiryModal, Analytics, CookieBanner, WhatsAppFloat
    │   ├── home/                 # Homepage bands (Nine Arch Bridge Depth Hero, Scroll Capabilities Portal, Sage 4-Service Strip, Tours, Visa, Flights, Fleet, Featured Places, Experiences, 4 Steps, Stories, FAQs, Closing Banner)
    │   ├── layout/               # SiteShell, auto-hide Navbar (with USD|LKR switcher), Footer
    │   ├── motion/               # GSAP MotionPrimitives & DepthHeroChoreography
    │   ├── providers/            # TanStack QueryProvider & CurrencyProvider
    │   └── seo/                  # Escaped TravelAgency, WebSite, Breadcrumb, FAQ, TouristTrip & Service JSON-LD
    ├── data/                     # Typed fallback/seed catalog (canonical USD tours/vehicles, 22 visas, featured destinations, experiences, FAQs)
    ├── hooks/                    # TanStack Query public & admin hooks
    ├── i18n/                     # Brand & contact strings (en.ts)
    ├── lib/
    │   ├── currency.ts           # Pure USD <-> LKR conversion & formatting helpers (+ currency.test.ts)
    │   ├── data/catalog.ts       # Server-side Supabase catalog fetchers with explicit public column projections
    │   ├── email.ts              # HTML-escaped & header-sanitized Resend email sender
    │   ├── media/extract-subject.ts # ONNX + Sharp subject extraction & bokeh background generator
    │   ├── motion/gsap.ts        # GSAP + ScrollTrigger singleton & easing constants
    │   ├── security/rate-limit.ts # Salted IP hashing & persistent Postgres rate-limit client
    │   ├── supabase/             # client.ts, server.ts, admin.ts, proxy.ts, require-staff.ts
    │   └── validation/           # Zod schemas & Vitest suites (enquiries.ts, admin.ts, *.test.ts)
    └── types/domain.ts           # Shared TypeScript domain interfaces
```

---

## 4. Application Routes & API Surface

### Public Pages
- `/` — Hybrid editorial & interactive homepage: 4-layer Nine Arch Bridge (Ella) depth hero, full-screen sticky scroll-through 6-pillar showcase, Sage 4-service strip, Tours showcase, 3D pop-out Visa Spotlight, Flights banner, Vehicle fleet preview, 3D pop-out Featured Places, *Discover Sri Lanka Differently* experiences, Sage 4 Easy Steps, Traveller Stories, animated Good Questions FAQ accordion & *"So, where else?"* closing banner.
- `/international-tours`, `/sri-lanka-tours`, `/domestic-tours`, `/tours/[slug]`
- `/experiences`
- `/visa-services`, `/visa-services/[slug]`
- `/flights`, `/vehicles`, `/hotels`, `/customise-trip`
- `/about`, `/contact`
- `/legal/privacy-policy`, `/legal/cookie-policy`, `/legal/terms-and-conditions`, `/legal/cancellation-refund-policy`
- `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/twitter-image`

### Admin CRM & CMS Pages (`/admin`)
- `/admin/login` — Staff authentication with immediate `public.profiles.role` verification
- `/admin` — Operations KPI dashboard & recent enquiries
- `/admin/enquiries`, `/admin/enquiries/[id]` — Unified inbox (`EW-YYYY-XXXX`), workflow transitions, quotation builder (`EWQ-YYYY-XXXX`), communication logs, payment ledger
- `/admin/customers` — Customer directory & booking history
- `/admin/suppliers` — Partner directory CRUD
- `/admin/content` — 6-tab CMS (Featured Destinations, Visa Destinations, Vehicles & USD Rates, Tour Packages & USD Rates, Testimonials, FAQs) + AI Subject-Extraction Pop-Out Studio & Media uploader
- `/admin/users` — Administrator-only user account management (create accounts with optional automatic email verification, verify unverified emails, change roles, reset passwords, suspend/reactivate, delete accounts)

### API Route Handlers
| Scope | Endpoints | Auth & Protection |
| --- | --- | --- |
| **Public Catalog & FX (`GET`)** | `/api/exchange-rate`, `/api/catalog/tours`, `/api/catalog/visas`, `/api/catalog/vehicles`, `/api/catalog/experiences`, `/api/catalog/testimonials`, `/api/catalog/faqs`, `/api/catalog/featured-destinations` | Published-only RLS (`is_published = true` / `is_approved = true`), explicit public column projections, 1 h server-cached FX lookup with safe fallback |
| **Public Intake (`POST`)** | `/api/enquiries`, `/api/feedback` | Zod validation (8 KB / 30-key `details` cap), honeypot, persistent distributed rate limiting (`public.check_rate_limit`), lookup-or-insert customer intake, auto `EW-YYYY-XXXX` booking ref, escaped Resend emails |
| **Admin CRM/CMS** | `/api/admin/stats`, `/api/admin/enquiries`, `/api/admin/enquiries/[id]`, `/api/admin/customers`, `/api/admin/suppliers`, `/api/admin/content`, `/api/admin/upload`, `/api/admin/process-subject`, `/api/admin/users` | `requireStaff()` (`verifySameOriginRequest` CSRF check + `supabase.auth.getUser()` + granular role allowlist; `/api/admin/users` strictly `ADMIN_ONLY_ROLES`), strict per-table Zod schemas (`src/lib/validation/admin.ts`), `Cache-Control: no-store`, PostgreSQL RLS |

---

## 5. Supabase Schema, RLS & Storage

### Migrations (`supabase/migrations/`)
1. `20261219172349_init_hue_craft_schema.sql` — 13 core tables (`profiles`, `customers`, `suppliers`, `enquiries`, `quotations`, `communication_logs`, `payment_records`, `tour_packages`, `visa_countries`, `vehicles`, `experiences`, `testimonials`, `faqs`), booking/quote sequences, `private.is_staff()` / `private.current_user_role()` / `private.handle_new_user()` trigger, explicit `GRANT`s, RLS policies, and public-read `media` storage bucket (`10 MiB`, JPEG/PNG/WebP/AVIF).
2. `20261222142546_add_featured_destinations_and_popout_images.sql` — `public.featured_destinations` table + RLS/indexes and `bg_image_url` / `subject_image_url` columns on `public.visa_countries`.
3. `20261223093914_harden_rls_roles_and_rate_limits.sql` — `private.is_admin()`, `private.is_manager()`, least-privilege write/delete RLS separation, `private.rate_limits` + `service_role`-only `public.check_rate_limit()`, and HTTPS upgrade on China embassy link.
4. `20261223225000_elsewhere_refs_and_usd_pricing.sql` — Updates `private.assign_booking_ref()` (`EW-YYYY-XXXX`) and `private.assign_quote_number()` (`EWQ-YYYY-XXXX`), adds `public.vehicles.daily_rate_usd` + backfills from `daily_rate_lkr`, and normalizes `public.tour_packages` rows to canonical `USD`.

### Role-Based Access Control (`public.profiles.role`)
- **`admin`**: Full CRM/CMS/User Management access (`/admin`, `/admin/enquiries`, `/admin/customers`, `/admin/suppliers`, `/admin/content`, `/admin/users`), supplier CRUD, payment writes/deletes, and record deletion.
- **`staff`**: Manager CRUD across enquiries, customers, catalog content & media/pop-out uploads, view-only Suppliers (`/admin/suppliers`), no `/admin/users`, no payment writes, no deletions.
- **`ticketing`**: Strictly scoped to Overview (`/admin`) and **Flight (`flight`) enquiries only** (`/admin/enquiries`).
- **`visa_agent`**: Strictly scoped to Overview (`/admin`) and **Visa (`visa`) enquiries only** (`/admin/enquiries`).
- **`customer`** *(default on new auth signups)*: Public site only; blocked from `/admin/**` and `/api/admin/**`.

---

## 6. Security Controls (OWASP ASVS 4.0.3)

- **Email & Markup Sanitization:** HTML-escaped & CR/LF header-sanitized transactional emails (`src/lib/email.ts`), `<` → `\u003c` JSON-LD serialization (`src/components/seo/JsonLd.tsx`), strict GA4 ID regex (`src/components/common/Analytics.tsx`), and `safeExternalHref`/`safeInternalHref` URL guards blocking `javascript:` and protocol-relative redirects.
- **Upload Hardening:** `POST /api/admin/upload` and `POST /api/admin/process-subject` enforce 10 MB caps, folder/MIME allowlists, random UUID filenames, and `sharp` decode/re-encode (stripping EXIF metadata and polyglot payloads).
- **Rate Limiting & Anti-Overwrite:** Persistent PostgreSQL rate limiting keyed on salted SHA-256 hashes of trusted edge IP headers, plus lookup-or-insert customer intake preserving existing CRM records.
- **Transport & Browser Headers (`next.config.ts`):** `Content-Security-Policy` (`'unsafe-eval'` enabled only in development; omitted in production), `Strict-Transport-Security`, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `poweredByHeader: false`, and `Cache-Control: no-store` on `/admin/**` and `/api/admin/**`.

---

## 7. Local Development & Setup

### Prerequisites
- Node.js `>= 22.0.0`
- `pnpm` (`packageManager: pnpm@12.26.0`)

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local` and fill in your Supabase & site values (never commit `.env.local`).

### 3. Push Migrations & Seed Catalog (Supabase CLI)
```bash
npx supabase db push --dry-run --remote
npx supabase db push --yes --remote
npx supabase db advisors --remote
node --env-file=.env.local scripts/seed-supabase.ts
```

### 4. Promote First Admin User (Supabase SQL Editor)
```sql
insert into public.profiles (id, email, full_name, role)
select
  id,
  email,
  coalesce(nullif(raw_user_meta_data ->> 'full_name', ''), 'elsewhere Admin'),
  'admin'
from auth.users
where email = 'your-admin-email@example.com'
on conflict (id) do update
set
  role = 'admin',
  full_name = coalesce(nullif(public.profiles.full_name, ''), excluded.full_name);
```

### 5. Run & Verify
```bash
pnpm dev        # Start local dev server (http://localhost:3000)
pnpm test       # Run Vitest unit, SEO, currency & security test suites
pnpm typecheck  # TypeScript strict check
pnpm build      # Production build
```

---

## 8. Netlify Deployment

- Build configuration lives in `netlify.toml` (`command = "pnpm build"`, `publish = ".next"`, `NODE_VERSION = "22"`, and `SECRETS_SCAN_OMIT_KEYS` for intentionally public variables so real server-only secrets remain actively scanned).
- Set `NEXT_PUBLIC_SITE_URL` in Netlify Environment Variables to your live HTTPS URL (not `http://localhost:3000`).
- Add your production URL (`https://<your-domain>/**`) to **Supabase → Authentication → URL Configuration → Redirect URLs** and set **Site URL** for production admin sign-in.
