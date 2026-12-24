import { z } from "zod";

const SUPABASE_HOST = "qdlhmbfxfzazlghpcind.supabase.co";

/**
 * Validates external HTTPS URLs only (blocks javascript:, data:, vbscript:, plaintext http:).
 */
export function isSafeHttpsUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Validates internal relative paths (e.g. "/sri-lanka-tours") while rejecting protocol-relative "//evil.com".
 */
export function isSafeRelativePath(value: string): boolean {
  return value.startsWith("/") && !value.startsWith("//") && !/[\r\n\0]/.test(value);
}

/**
 * Validates image URLs stored in catalog tables: either local `/images/...` paths
 * or HTTPS URLs hosted on the project's Supabase Storage bucket.
 */
export function isSafeCatalogImageUrl(value: string): boolean {
  if (value === "") return true;
  if (isSafeRelativePath(value)) return true;
  try {
    const parsed = new URL(value);
    return (
      parsed.protocol === "https:" &&
      parsed.hostname === SUPABASE_HOST &&
      parsed.pathname.startsWith("/storage/v1/object/public/")
    );
  } catch {
    return false;
  }
}

/**
 * Defensive render-time URL sanitizer for external href attributes.
 */
export function safeExternalHref(value: string | null | undefined, fallback = "/"): string {
  if (!value) return fallback;
  const trimmed = value.trim();
  return isSafeHttpsUrl(trimmed) ? trimmed : fallback;
}

/**
 * Defensive render-time URL sanitizer for internal app routes.
 */
export function safeInternalHref(value: string | null | undefined, fallback = "/"): string {
  if (!value) return fallback;
  const trimmed = value.trim();
  return isSafeRelativePath(trimmed) ? trimmed : fallback;
}

export const positiveIntIdSchema = z.coerce.number().int().positive();

export const uuidSchema = z.string().uuid("Invalid user ID.");

export const USER_ROLES = [
  "admin",
  "staff",
  "ticketing",
  "visa_agent",
  "customer",
] as const;

export const strongPasswordSchema = z
  .string()
  .min(12, "Password must be at least 12 characters.")
  .max(128, "Password must be at most 128 characters.")
  .refine(
    (val) => /[A-Za-z]/.test(val) && /\d/.test(val),
    "Password must include both letters and numbers."
  );

export const adminUserCreateSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  full_name: z.string().trim().max(120).optional().default(""),
  password: strongPasswordSchema,
  role: z.enum(USER_ROLES).default("staff"),
  email_confirm: z.boolean().default(true),
});

export const adminUserPatchSchema = z.object({
  id: uuidSchema,
  full_name: z.string().trim().max(120).optional(),
  role: z.enum(USER_ROLES).optional(),
  email_confirm: z.boolean().optional(),
  password: strongPasswordSchema.optional(),
  is_suspended: z.boolean().optional(),
});

const safeImageSchema = z
  .string()
  .trim()
  .max(500)
  .refine(isSafeCatalogImageUrl, "Image URL must be a local path or project Supabase Storage URL");

const safeHttpsUrlSchema = z
  .string()
  .trim()
  .max(500)
  .refine(isSafeHttpsUrl, "URL must use https://");

const safeRelativeHrefSchema = z
  .string()
  .trim()
  .max(200)
  .refine(isSafeRelativePath, "Link must be a relative path starting with /");

const slugSchema = z
  .string()
  .trim()
  .min(2)
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must contain lowercase letters, numbers, and hyphens only");

// --- Admin Customers PATCH ---
export const adminCustomerPatchSchema = z.object({
  id: positiveIntIdSchema,
  notes: z.string().trim().max(2000).nullable().optional(),
  nationality: z.string().trim().max(80).nullable().optional(),
  preferred_currency: z.enum(["USD", "LKR"]).optional(),
});

// --- Admin Suppliers ---
const SUPPLIER_CATEGORIES = [
  "vehicle",
  "hotel",
  "tour_operator",
  "airline",
  "experience",
] as const;

export const adminSupplierCreateSchema = z.object({
  name: z.string().trim().min(2).max(160),
  category: z.enum(SUPPLIER_CATEGORIES),
  contact_person: z.string().trim().max(120).nullable().optional().or(z.literal("")),
  email: z.string().trim().email().max(160).nullable().optional().or(z.literal("")),
  phone: z.string().trim().max(40).nullable().optional().or(z.literal("")),
  location: z.string().trim().max(160).nullable().optional().or(z.literal("")),
  notes: z.string().trim().max(2000).nullable().optional().or(z.literal("")),
});

export const adminSupplierPatchSchema = z.object({
  id: positiveIntIdSchema,
  name: z.string().trim().min(2).max(160).optional(),
  category: z.enum(SUPPLIER_CATEGORIES).optional(),
  contact_person: z.string().trim().max(120).nullable().optional(),
  email: z.string().trim().email().max(160).nullable().optional().or(z.literal("")),
  phone: z.string().trim().max(40).nullable().optional(),
  location: z.string().trim().max(160).nullable().optional(),
  notes: z.string().trim().max(2000).nullable().optional(),
  is_active: z.boolean().optional(),
});

// --- Admin Enquiry Detail PATCH & POST Actions ---
export const ENQUIRY_STATUSES = [
  "new",
  "contacted",
  "quoted",
  "confirmed",
  "completed",
  "cancelled",
] as const;

export const PAYMENT_STATUSES = [
  "unpaid",
  "deposit_paid",
  "paid",
  "refunded",
] as const;

export const adminEnquiryPatchSchema = z.object({
  status: z.enum(ENQUIRY_STATUSES).optional(),
  payment_status: z.enum(PAYMENT_STATUSES).optional(),
  assigned_to: z.string().uuid().nullable().optional(),
});

export const adminEnquiryActionSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("add_quotation"),
    amount: z.coerce.number().finite().min(0).max(100_000_000),
    currency: z.enum(["USD", "LKR"]).default("USD"),
    summary: z.string().trim().min(1).max(2000),
    valid_until: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .nullable()
      .optional()
      .or(z.literal("")),
    status: z
      .enum(["draft", "sent", "accepted", "revised", "declined"])
      .optional()
      .default("sent"),
  }),
  z.object({
    action: z.literal("add_communication"),
    channel: z.enum(["email", "whatsapp", "phone", "internal_note"]),
    summary: z.string().trim().min(1).max(2000),
  }),
  z.object({
    action: z.literal("add_payment"),
    amount: z.coerce.number().finite().min(0).max(100_000_000),
    currency: z.enum(["USD", "LKR"]).default("USD"),
    method: z.enum(["bank_transfer", "card", "cash", "gateway"]),
    status: z.enum(["pending", "confirmed", "refunded"]).default("confirmed"),
    reference_no: z.string().trim().max(120).nullable().optional().or(z.literal("")),
    new_payment_status: z.enum(PAYMENT_STATUSES).optional(),
  }),
]);

// --- Admin Content Table Schemas (Allowlisted per table, zero mass assignment) ---
// Base field shapes have NO .default() so .partial() PATCH schemas never overwrite omitted columns.
const featuredDestinationBaseSchema = z.object({
  slug: slugSchema,
  name: z.string().trim().min(2).max(120),
  region: z.string().trim().min(2).max(80),
  highlight: z.string().trim().max(300),
  href: safeRelativeHrefSchema,
  bg_image_url: safeImageSchema,
  subject_image_url: safeImageSchema,
  is_large: z.boolean(),
  sort_order: z.coerce.number().int().min(0).max(1000),
  is_published: z.boolean(),
});

const featuredDestinationCreateSchema = featuredDestinationBaseSchema.extend({
  highlight: z.string().trim().max(300).default(""),
  href: safeRelativeHrefSchema.default("/sri-lanka-tours"),
  bg_image_url: safeImageSchema.default(""),
  subject_image_url: safeImageSchema.default(""),
  is_large: z.boolean().default(false),
  sort_order: z.coerce.number().int().min(0).max(1000).default(0),
  is_published: z.boolean().default(true),
});

const visaCountryBaseSchema = z.object({
  slug: slugSchema,
  country_name: z.string().trim().min(2).max(120),
  region: z.enum(["Asia", "Middle East", "Europe", "Other"]),
  flag_code: z.string().trim().min(2).max(4).regex(/^[A-Z0-9]+$/i),
  overview: z.string().trim().max(2500),
  official_website_url: safeHttpsUrlSchema,
  supported_categories: z.array(z.string().trim().max(120)).max(15),
  application_process: z
    .array(
      z.object({
        step: z.number().int().positive(),
        title: z.string().trim().max(160),
        description: z.string().trim().max(800),
      })
    )
    .max(12),
  document_checklist: z.array(z.string().trim().max(300)).max(30),
  government_fees_info: z.string().trim().max(1000),
  appointment_info: z.string().trim().max(1000),
  processing_time_info: z.string().trim().max(500),
  faqs: z
    .array(
      z.object({
        question: z.string().trim().max(300),
        answer: z.string().trim().max(1500),
      })
    )
    .max(20),
  bg_image_url: safeImageSchema,
  subject_image_url: safeImageSchema,
  is_published: z.boolean(),
});

const visaCountryCreateSchema = visaCountryBaseSchema.extend({
  overview: z.string().trim().max(2500).default(""),
  supported_categories: z.array(z.string().trim().max(120)).max(15).default([]),
  application_process: visaCountryBaseSchema.shape.application_process.default([]),
  document_checklist: z.array(z.string().trim().max(300)).max(30).default([]),
  government_fees_info: z.string().trim().max(1000).default(""),
  appointment_info: z.string().trim().max(1000).default(""),
  processing_time_info: z.string().trim().max(500).default(""),
  faqs: visaCountryBaseSchema.shape.faqs.default([]),
  bg_image_url: safeImageSchema.default(""),
  subject_image_url: safeImageSchema.default(""),
  is_published: z.boolean().default(true),
});

const tourPackageBaseSchema = z.object({
  slug: slugSchema,
  title: z.string().trim().min(3).max(180),
  tour_type: z.enum(["international", "inbound", "domestic"]),
  destination: z.string().trim().min(2).max(120),
  categories: z.array(z.string().trim().max(80)).max(15),
  duration_days: z.coerce.number().int().min(1).max(90),
  duration_nights: z.coerce.number().int().min(0).max(90),
  starting_price: z.coerce.number().finite().min(0).max(100_000_000),
  currency: z.enum(["USD", "LKR"]),
  travel_dates_info: z.string().trim().max(300),
  accommodation_summary: z.string().trim().max(500),
  transport_info: z.string().trim().max(500),
  itinerary: z
    .array(
      z.object({
        day: z.number().int().positive(),
        title: z.string().trim().max(180),
        description: z.string().trim().max(1200),
        meals: z.string().trim().max(120).optional(),
        overnight: z.string().trim().max(120).optional(),
      })
    )
    .max(45),
  inclusions: z.array(z.string().trim().max(300)).max(30),
  exclusions: z.array(z.string().trim().max(300)).max(30),
  terms_conditions: z.string().trim().max(2500),
  images: z.array(safeImageSchema).max(12),
  is_featured: z.boolean(),
  is_published: z.boolean(),
});

const tourPackageCreateSchema = tourPackageBaseSchema.extend({
  categories: z.array(z.string().trim().max(80)).max(15).default([]),
  currency: z.enum(["USD", "LKR"]).default("USD"),
  travel_dates_info: z.string().trim().max(300).default("Flexible Year-Round Departures"),
  accommodation_summary: z.string().trim().max(500).default(""),
  transport_info: z.string().trim().max(500).default(""),
  itinerary: tourPackageBaseSchema.shape.itinerary.default([]),
  inclusions: z.array(z.string().trim().max(300)).max(30).default([]),
  exclusions: z.array(z.string().trim().max(300)).max(30).default([]),
  terms_conditions: z.string().trim().max(2500).default(""),
  images: z.array(safeImageSchema).max(12).default([]),
  is_featured: z.boolean().default(false),
  is_published: z.boolean().default(true),
});

const vehicleBaseSchema = z.object({
  slug: slugSchema,
  name: z.string().trim().min(2).max(140),
  category: z.enum([
    "car",
    "suv",
    "van",
    "kdh",
    "minibus",
    "luxury",
    "airport_transfer",
  ]),
  seating_capacity: z.coerce.number().int().min(1).max(80),
  luggage_capacity: z.coerce.number().int().min(0).max(80),
  facilities: z.array(z.string().trim().max(120)).max(20),
  driver_options: z.array(z.string().trim().max(120)).max(10),
  rental_conditions: z.string().trim().max(1500),
  daily_rate_usd: z.coerce.number().finite().min(0).max(100_000).optional(),
  daily_rate_lkr: z.coerce.number().finite().min(0).max(10_000_000),
  images: z.array(safeImageSchema).max(10),
  supplier_id: positiveIntIdSchema.nullable().optional(),
  supplier_confirmed_available: z.boolean(),
  is_published: z.boolean(),
});

const vehicleCreateSchema = vehicleBaseSchema.extend({
  luggage_capacity: z.coerce.number().int().min(0).max(80).default(2),
  facilities: z.array(z.string().trim().max(120)).max(20).default([]),
  driver_options: z.array(z.string().trim().max(120)).max(10).default([]),
  rental_conditions: z.string().trim().max(1500).default(""),
  daily_rate_usd: z.coerce.number().finite().min(0).max(100_000).default(0),
  daily_rate_lkr: z.coerce.number().finite().min(0).max(10_000_000).default(0),
  images: z.array(safeImageSchema).max(10).default([]),
  supplier_confirmed_available: z.boolean().default(false),
  is_published: z.boolean().default(true),
});

const experienceBaseSchema = z.object({
  slug: slugSchema,
  title: z.string().trim().min(3).max(160),
  category: z.string().trim().min(2).max(100),
  location: z.string().trim().min(2).max(120),
  duration: z.string().trim().min(2).max(80),
  summary: z.string().trim().min(5).max(500),
  description: z.string().trim().min(5).max(3000),
  highlights: z.array(z.string().trim().max(200)).max(15),
  image_url: safeImageSchema,
  is_featured: z.boolean(),
  is_published: z.boolean(),
});

const experienceCreateSchema = experienceBaseSchema.extend({
  highlights: z.array(z.string().trim().max(200)).max(15).default([]),
  image_url: safeImageSchema.default(""),
  is_featured: z.boolean().default(false),
  is_published: z.boolean().default(true),
});

const testimonialBaseSchema = z.object({
  customer_name: z.string().trim().min(2).max(100),
  origin_country: z.string().trim().min(2).max(80),
  trip_type: z.string().trim().min(2).max(120),
  rating: z.coerce.number().int().min(1).max(5),
  quote: z.string().trim().min(10).max(1000),
  is_approved: z.boolean(),
});

const testimonialCreateSchema = testimonialBaseSchema.extend({
  is_approved: z.boolean().default(false),
});

const faqBaseSchema = z.object({
  category: z.string().trim().min(2).max(80),
  question: z.string().trim().min(5).max(300),
  answer: z.string().trim().min(5).max(2000),
  sort_order: z.coerce.number().int().min(0).max(1000),
  is_published: z.boolean(),
});

const faqCreateSchema = faqBaseSchema.extend({
  category: z.string().trim().min(2).max(80).default("General"),
  sort_order: z.coerce.number().int().min(0).max(1000).default(0),
  is_published: z.boolean().default(true),
});

const CONTINENT_VALUES = [
  "Asia",
  "Africa",
  "Europe",
  "North America & Caribbean",
  "South America",
  "Australia & Oceania",
] as const;

const SRI_LANKA_PROVINCE_VALUES = [
  "Western Province",
  "Central Province",
  "Southern Province",
  "Northern Province",
  "Eastern Province",
  "North Central Province",
  "North Western Province",
  "Uva Province",
  "Sabaragamuwa Province",
] as const;

const internationalDestinationBaseSchema = z.object({
  slug: slugSchema,
  country_name: z.string().trim().min(2).max(120),
  continent: z.enum(CONTINENT_VALUES),
  sort_order: z.coerce.number().int().min(0).max(1000),
  is_published: z.boolean(),
});

const internationalDestinationCreateSchema =
  internationalDestinationBaseSchema.extend({
    sort_order: z.coerce.number().int().min(0).max(1000).default(0),
    is_published: z.boolean().default(true),
  });

const sriLankaDestinationBaseSchema = z.object({
  slug: slugSchema,
  name: z.string().trim().min(2).max(140),
  province: z.enum(SRI_LANKA_PROVINCE_VALUES),
  secondary_province: z.enum(SRI_LANKA_PROVINCE_VALUES).nullable().optional(),
  highlight: z.string().trim().max(300),
  sort_order: z.coerce.number().int().min(0).max(1000),
  is_published: z.boolean(),
});

const sriLankaDestinationCreateSchema = sriLankaDestinationBaseSchema.extend({
  highlight: z.string().trim().max(300).default(""),
  sort_order: z.coerce.number().int().min(0).max(1000).default(0),
  is_published: z.boolean().default(true),
});

const sriLankaCategoryBaseSchema = z.object({
  slug: slugSchema,
  name: z.string().trim().min(2).max(140),
  place_column_label: z.string().trim().min(2).max(60),
  detail_column_label: z.string().trim().min(2).max(60),
  advisory_note: z.string().trim().max(1000),
  sort_order: z.coerce.number().int().min(0).max(1000),
  is_published: z.boolean(),
});

const sriLankaCategoryCreateSchema = sriLankaCategoryBaseSchema.extend({
  place_column_label: z.string().trim().min(2).max(60).default("Place"),
  detail_column_label: z.string().trim().min(2).max(60).default("What for"),
  advisory_note: z.string().trim().max(1000).default(""),
  sort_order: z.coerce.number().int().min(0).max(1000).default(0),
  is_published: z.boolean().default(true),
});

const sriLankaCategoryPlaceBaseSchema = z.object({
  category_slug: slugSchema,
  place_name: z.string().trim().min(2).max(160),
  highlights: z.string().trim().min(2).max(500),
  best_months: z.string().trim().max(120),
  is_available: z.boolean(),
  staff_note: z.string().trim().max(1000),
  sort_order: z.coerce.number().int().min(0).max(1000),
  is_published: z.boolean(),
});

const sriLankaCategoryPlaceCreateSchema =
  sriLankaCategoryPlaceBaseSchema.extend({
    best_months: z.string().trim().max(120).default(""),
    is_available: z.boolean().default(true),
    staff_note: z.string().trim().max(1000).default(""),
    sort_order: z.coerce.number().int().min(0).max(1000).default(0),
    is_published: z.boolean().default(true),
  });

export const CONTENT_CREATE_SCHEMAS = {
  featured_destinations: featuredDestinationCreateSchema,
  visa_countries: visaCountryCreateSchema,
  tour_packages: tourPackageCreateSchema,
  vehicles: vehicleCreateSchema,
  experiences: experienceCreateSchema,
  testimonials: testimonialCreateSchema,
  faqs: faqCreateSchema,
  international_destinations: internationalDestinationCreateSchema,
  sri_lanka_destinations: sriLankaDestinationCreateSchema,
  sri_lanka_categories: sriLankaCategoryCreateSchema,
  sri_lanka_category_places: sriLankaCategoryPlaceCreateSchema,
} as const;

export const CONTENT_PATCH_SCHEMAS = {
  featured_destinations: featuredDestinationBaseSchema.partial(),
  visa_countries: visaCountryBaseSchema.partial(),
  tour_packages: tourPackageBaseSchema.partial(),
  vehicles: vehicleBaseSchema.partial(),
  experiences: experienceBaseSchema.partial(),
  testimonials: testimonialBaseSchema.partial(),
  faqs: faqBaseSchema.partial(),
  international_destinations: internationalDestinationBaseSchema.partial(),
  sri_lanka_destinations: sriLankaDestinationBaseSchema.partial(),
  sri_lanka_categories: sriLankaCategoryBaseSchema.partial(),
  sri_lanka_category_places: sriLankaCategoryPlaceBaseSchema.partial(),
} as const;

export type AllowedContentTable = keyof typeof CONTENT_CREATE_SCHEMAS;

export function isAllowedContentTable(
  table: string
): table is AllowedContentTable {
  return Object.prototype.hasOwnProperty.call(CONTENT_CREATE_SCHEMAS, table);
}
