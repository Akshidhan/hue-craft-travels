import { z } from "zod";

export const ENQUIRY_TYPES = [
  "general",
  "visa",
  "flight",
  "tour_international",
  "tour_inbound",
  "tour_domestic",
  "vehicle",
  "hotel",
  "experience",
  "custom_trip",
] as const;

export const enquirySubmissionSchema = z.object({
  enquiry_type: z.enum(ENQUIRY_TYPES),
  full_name: z.string().trim().min(2, "Please enter your full name").max(120),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone/WhatsApp number")
    .max(40),
  whatsapp: z.string().trim().max(40).optional().or(z.literal("")),
  nationality: z.string().trim().max(80).optional().or(z.literal("")),
  preferred_currency: z.enum(["USD", "LKR"]).optional().default("USD"),
  source_page: z
    .string()
    .trim()
    .max(200)
    .refine(
      (val) => val === "" || (val.startsWith("/") && !val.startsWith("//")),
      "Invalid source page"
    )
    .optional(),
  details: z
    .record(z.string().max(80), z.unknown())
    .default({})
    .refine((obj) => Object.keys(obj).length <= 30, "Too many detail fields")
    .refine(
      (obj) => JSON.stringify(obj).length <= 8192,
      "Enquiry details exceed maximum allowed size"
    ),
  // Anti-spam honeypot field — must stay empty for real visitors
  website: z.string().optional().default(""),
  // Retained as optional telemetry field without silently dropping fast autofill users
  form_loaded_at: z.number().optional(),
});

export type EnquirySubmissionInput = z.infer<typeof enquirySubmissionSchema>;

export const feedbackSubmissionSchema = z.object({
  customer_name: z.string().trim().min(2, "Please enter your name").max(100),
  origin_country: z.string().trim().min(2, "Please enter your country").max(80),
  trip_type: z.string().trim().min(2, "Please specify your trip").max(120),
  rating: z.number().int().min(1).max(5),
  quote: z
    .string()
    .trim()
    .min(12, "Please share a brief review (at least 12 characters)")
    .max(1000),
  website: z.string().optional().default(""),
});

export type FeedbackSubmissionInput = z.infer<typeof feedbackSubmissionSchema>;

/**
 * Only flag a submission as spam when the hidden honeypot field is populated.
 * Never silently reject fast autofill/password-manager submissions with a fake confirmation.
 */
export function isLikelySpam(payload: {
  website?: string;
  form_loaded_at?: number;
}): boolean {
  return Boolean(payload.website && payload.website.trim().length > 0);
}

export function formatBookingReferencePreview(
  seq: number,
  year = new Date().getFullYear()
) {
  return `EW-${year}-${String(seq).padStart(4, "0")}`;
}

export function getVehicleAvailabilityDisplay(confirmed: boolean): {
  showLiveAvailableBadge: boolean;
  label: string;
} {
  if (confirmed) {
    return {
      showLiveAvailableBadge: true,
      label: "Available (Supplier Confirmed)",
    };
  }
  return {
    showLiveAvailableBadge: false,
    label: "Availability Confirmed on Request",
  };
}
