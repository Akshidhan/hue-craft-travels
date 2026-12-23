# Hue Craft Travels & Tourism — Technical Documentation

Full-stack travel & tourism web platform and internal CRM/CMS for **Hue Craft Travels & Tourism** (*"Discover More. Travel Better. Experience Differently."*).

---

## 1. Tech Stack

| Layer | Technology |
| --- | --- |
| **Framework** | Next.js 16.5.3 (App Router, Turbopack, `src/proxy.ts` network proxy) |
| **UI & Styling** | React 19.3.1, TypeScript 7.1.2, Tailwind CSS v4.3.5, Lucide React |
| **Typography** | Self-hosted variable fonts via `next/font/local` (`Fraunces` display + `Plus Jakarta Sans` UI in `src/app/fonts/`) |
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

    Proxy -->|"Public Pages (ISR 60s)"| PublicApp["App Router Pages + SSR TanStack Query"]
    Proxy -->|"Auth + Role Gate (/admin/**)"| AdminApp["Admin CRM & CMS (/admin)"]
    Proxy -->|"API Routes"| ApiLayer["Route Handlers (/api/*)"]

    PublicApp -->|"Read Published Catalog"| SupaAnon["Supabase Data API (anon + RLS)"]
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
- **Next.js 16 Network Proxy (`src/proxy.ts` → `src/lib/supabase/proxy.ts`):** Refreshes Supabase SSR cookies, verifies JWT claims via `supabase.auth.getClaims()`, checks `public.profiles.role` for `/admin/**`, preserves refreshed cookies on redirects, and redirects unauthorized sessions to `/admin/login?reason=unauthorized`.
- **Motion Discipline (`src/lib/motion/gsap.ts`, `src/components/motion/MotionPrimitives.tsx`):** Strictly composite-only `transform`/`opacity` animations, pointer-fine opposite-plane parallax (`gsap.quickTo`), GPU-accelerated `.navbar-slide` auto-hide header, CSS Grid `0fr <-> 1fr` FAQ accordion, and `prefers-reduced-motion: reduce` fallbacks.

---

## 3. Repository Structure

```text
├── next.config.ts                # Security headers (CSP, HSTS, no-store), image domains, serverExternalPackages
├── netlify.toml                  # Build command, publish dir, Node 22, SECRETS_SCAN_OMIT_KEYS
├── .node-version                 # Node 22 runtime pin
├── pnpm-workspace.yaml           # Native build allowlist (sharp, onnxruntime-node)
├── public/
│   └── images/                   # Editorial photography & public/images/popout/ transparent cutouts
├── scripts/
│   └── seed-supabase.ts          # Idempotent catalog seed script (81 rows)
├── supabase/
│   ├── config.jsonc              # Auth, password policy, MFA, session timeout & storage config
│   └── migrations/               # Ordered PostgreSQL schema, RLS & hardening migrations
└── src/
    ├── proxy.ts                  # Next.js 16 request proxy entry point
    ├── app/                      # App Router public pages, admin portal & API route handlers
    ├── components/
    │   ├── admin/                # AdminShell, SubjectPopUploader
    │   ├── brand/                # Custom SVG Logo
    │   ├── common/               # PopOutDestinationCard, EnquiryForm, Analytics, CookieBanner, WhatsAppFloat
    │   ├── home/                 # 10 homepage bands (Hero, Capabilities Portal, Metrics, Visa, Tours, Fleet, Pop-Out Grid, Experiences, Trust & FAQ)
    │   ├── layout/               # SiteShell, auto-hide Navbar, Footer
    │   ├── motion/               # GSAP MotionPrimitives & DepthHeroChoreography
    │   ├── providers/            # TanStack QueryProvider
    │   └── seo/                  # Escaped TravelAgency JSON-LD
    ├── data/                     # Typed fallback/seed catalog (tours, visas, featured destinations, vehicles, experiences, FAQs)
    ├── hooks/                    # TanStack Query public & admin hooks
    ├── i18n/                     # Brand & contact strings (en.ts)
    ├── lib/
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
- `/` — 10-band homepage: 4-layer Sigiriya depth hero, full-screen sticky scroll-through 6-pillar showcase, desk metrics, 3D pop-out Visa Spotlight, flights banner, International/Inbound/Domestic tour showcases, vehicle fleet preview, 3D pop-out Featured Destinations grid, unique Sri Lanka experiences, testimonials & animated FAQ accordion.
- `/international-tours`, `/sri-lanka-tours`, `/domestic-tours`, `/tours/[slug]`
- `/experiences`
- `/visa-services`, `/visa-services/[slug]`
- `/flights`, `/vehicles`, `/hotels`, `/customise-trip`
- `/about`, `/contact`
- `/legal/privacy-policy`, `/legal/cookie-policy`, `/legal/terms-and-conditions`, `/legal/cancellation-refund-policy`
- `/sitemap.xml`, `/robots.txt`

### Admin CRM & CMS Pages (`/admin`)
- `/admin/login` — Staff authentication with immediate `public.profiles.role` verification
- `/admin` — Operations KPI dashboard & recent enquiries
- `/admin/enquiries`, `/admin/enquiries/[id]` — Unified inbox, workflow transitions, quotation builder (`HCQ-YYYY-XXXX`), communication logs, payment ledger
- `/admin/customers` — Customer directory & booking history
- `/admin/suppliers` — Partner directory CRUD
- `/admin/content` — 6-tab CMS (Featured Destinations, Visa Destinations, Vehicles, Tour Packages, Testimonials, FAQs) + AI Subject-Extraction Pop-Out Studio & Media uploader
- `/admin/users` — Administrator-only user account management (list all auth accounts & email verification status, create accounts with optional automatic email verification, verify unverified emails, change roles, reset passwords, suspend/reactivate, and delete accounts with self-lockout guards)

### API Route Handlers
| Scope | Endpoints | Auth & Protection |
| --- | --- | --- |
| **Public Catalog (`GET`)** | `/api/catalog/tours`, `/api/catalog/visas`, `/api/catalog/vehicles`, `/api/catalog/experiences`, `/api/catalog/testimonials`, `/api/catalog/faqs`, `/api/catalog/featured-destinations` | Published-only RLS (`is_published = true` / `is_approved = true`) + explicit public column lists (never returns internal columns like `vehicles.supplier_id`) |
| **Public Intake (`POST`)** | `/api/enquiries`, `/api/feedback` | Zod validation (8 KB / 30-key `details` cap), honeypot, 1.5 s minimum submit delay, persistent distributed rate limiting (`public.check_rate_limit`), lookup-or-insert customer intake (never overwrites existing CRM customer records), auto `HC-YYYY-XXXX` booking ref, escaped Resend emails |
| **Admin CRM/CMS** | `/api/admin/stats`, `/api/admin/enquiries`, `/api/admin/enquiries/[id]`, `/api/admin/customers`, `/api/admin/suppliers`, `/api/admin/content`, `/api/admin/upload`, `/api/admin/process-subject`, `/api/admin/users` | `requireStaff()` (`verifySameOriginRequest` CSRF check + `supabase.auth.getUser()` + granular role allowlist; `/api/admin/users` strictly `ADMIN_ONLY_ROLES`), strict per-table Zod schemas (`src/lib/validation/admin.ts`), `Cache-Control: no-store`, PostgreSQL RLS |

---

## 5. Supabase Schema, RLS & Storage

### Migrations (`supabase/migrations/`)
1. `20261219172349_init_hue_craft_schema.sql` — 13 core tables (`profiles`, `customers`, `suppliers`, `enquiries`, `quotations`, `communication_logs`, `payment_records`, `tour_packages`, `visa_countries`, `vehicles`, `experiences`, `testimonials`, `faqs`), booking/quote sequences, `private.is_staff()` / `private.current_user_role()` / `private.handle_new_user()` trigger, explicit `GRANT`s, RLS policies, and public-read `media` storage bucket (`10 MiB`, JPEG/PNG/WebP/AVIF).
2. `20261222142546_add_featured_destinations_and_popout_images.sql` — `public.featured_destinations` table + RLS/indexes and `bg_image_url` / `subject_image_url` columns on `public.visa_countries`.
3. `20261223093914_harden_rls_roles_and_rate_limits.sql` — `private.is_admin()`, `private.is_manager()`, least-privilege write/delete RLS separation, `private.rate_limits` + `service_role`-only `public.check_rate_limit()`, and HTTPS upgrade on China embassy link.

### Role-Based Access Control (`public.profiles.role`)
- **`admin`**: Full CRM/CMS/User Management access (`/admin`, `/admin/enquiries`, `/admin/customers`, `/admin/suppliers`, `/admin/content`, `/admin/users`), supplier CRUD, payment writes/deletes, and record deletion.
- **`staff`**: Manager CRUD across enquiries, customers, catalog content & media/pop-out uploads, view-only Suppliers (`/admin/suppliers`), no `/admin/users`, no payment writes, no deletions.
- **`ticketing`**: Strictly scoped to Overview (`/admin`) and **Flight (`flight`) enquiries only** (`/admin/enquiries`); blocked from `/admin/customers`, `/admin/suppliers`, `/admin/content`, `/admin/users`, and non-flight enquiries.
- **`visa_agent`**: Strictly scoped to Overview (`/admin`) and **Visa (`visa`) enquiries only** (`/admin/enquiries`); blocked from `/admin/customers`, `/admin/suppliers`, `/admin/content`, `/admin/users`, and non-visa enquiries.
- **`customer`** *(default on new auth signups)*: Public site only; blocked from `/admin/**` and `/api/admin/**`.

---

## 6. Security Controls (OWASP ASVS 4.0.3)

- **Email & Markup Sanitization:** HTML-escaped & CR/LF header-sanitized transactional emails (`src/lib/email.ts`), `<` → `\u003c` JSON-LD serialization (`src/components/seo/JsonLd.tsx`), strict GA4 ID regex (`src/components/common/Analytics.tsx`), and `safeExternalHref`/`safeInternalHref` URL guards blocking `javascript:` and protocol-relative redirects.
- **Upload Hardening:** `POST /api/admin/upload` and `POST /api/admin/process-subject` enforce 10 MB caps, folder/MIME allowlists, random UUID filenames, and `sharp` decode/re-encode (stripping EXIF metadata and polyglot payloads).
- **Rate Limiting & Anti-Overwrite:** Persistent PostgreSQL rate limiting keyed on salted SHA-256 hashes of trusted edge IP headers (`x-nf-client-connection-ip`, `cf-connecting-ip`, `x-real-ip`, rightmost `x-forwarded-for`), plus lookup-or-insert customer intake preserving existing CRM records.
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
Copy `.env.example` to `.env.local` and fill in your Supabase & site values (never commit `.env.local`):

| Variable | Visibility | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Public | Supabase publishable key (RLS-protected) |
| `SUPABASE_JWKS_URL` | Public | Supabase Auth JWKS URL |
| `SUPABASE_SECRET_KEY` | **Secret** | Server-only key for public intake & rate-limit RPC |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical site URL (`http://localhost:3000` locally; live HTTPS URL in production) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Public | WhatsApp digits without `+` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public | Public contact email |
| `RESEND_API_KEY` | **Secret** | Optional Resend API key for enquiry notifications |
| `NOTIFICATION_FROM_EMAIL` / `NOTIFICATION_TEAM_EMAIL` | Config | Optional notification sender & team inbox |
| `NEXT_PUBLIC_GA_ID` / `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Public | Optional consent-gated GA4 & Search Console verification |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | Public / **Secret** | Optional Cloudflare Turnstile spam protection |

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
  coalesce(nullif(raw_user_meta_data ->> 'full_name', ''), 'Hue Craft Admin'),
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
pnpm test       # Run Vitest unit & security test suites
pnpm typecheck  # TypeScript strict check
pnpm build      # Production build
```

---

## 8. Netlify Deployment

- Build configuration lives in `netlify.toml` (`command = "pnpm build"`, `publish = ".next"`, `NODE_VERSION = "22"`, and `SECRETS_SCAN_OMIT_KEYS` for intentionally public variables so real server-only secrets remain actively scanned).
- Set `NEXT_PUBLIC_SITE_URL` in Netlify Environment Variables to your live HTTPS URL (not `http://localhost:3000`).
- Add your production URL (`https://<your-domain>/**`) to **Supabase → Authentication → URL Configuration → Redirect URLs** and set **Site URL** for production admin sign-in.
- *Optional future optimization:* `POST /api/admin/process-subject` runs `@imgly/background-removal-node` server-side; if Netlify serverless bundle size limits ever tighten as features grow, background removal can be moved client-side (`@imgly/background-removal`) inside `/admin/content` to keep the server route `sharp`-only.
