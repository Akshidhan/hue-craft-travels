import { NextResponse, type NextRequest } from "next/server";
import {
  createAdminClient,
  isSupabaseAdminConfigured,
} from "@/lib/supabase/admin";
import {
  enquirySubmissionSchema,
  isLikelySpam,
} from "@/lib/validation/enquiries";
import { sendEnquiryNotifications } from "@/lib/email";

// Lightweight per-process rate limiter (max 15 enquiries per IP per 10 minutes)
const rateBucket = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateBucket.get(ip);
  if (!entry || entry.resetAt < now) {
    rateBucket.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return true;
  }
  if (entry.count >= 15) return false;
  entry.count += 1;
  return true;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a few minutes or message us on WhatsApp." },
        { status: 429 }
      );
    }

    const raw = await request.json();
    const parsed = enquirySubmissionSchema.safeParse(raw);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        { error: firstIssue?.message || "Please check all required fields." },
        { status: 400 }
      );
    }

    const input = parsed.data;

    // Silently reject obvious automated spam while avoiding revealing trap mechanics
    if (isLikelySpam(input)) {
      return NextResponse.json({
        ok: true,
        bookingRef: `HC-${new Date().getFullYear()}-0000`,
        message: "Thank you. Your enquiry has been received.",
      });
    }

    if (!isSupabaseAdminConfigured()) {
      return NextResponse.json(
        {
          error:
            "Enquiry storage is not configured yet. Please add SUPABASE_SECRET_KEY to .env.local.",
        },
        { status: 503 }
      );
    }

    const admin = createAdminClient();
    const normalizedEmail = input.email.toLowerCase();

    // 1. Upsert customer profile by email
    const { data: customer, error: customerError } = await admin
      .from("customers")
      .upsert(
        {
          full_name: input.full_name,
          email: normalizedEmail,
          phone: input.phone,
          whatsapp: input.whatsapp || input.phone,
          nationality: input.nationality || null,
          preferred_currency: input.preferred_currency,
        },
        { onConflict: "email" }
      )
      .select("id")
      .single();

    if (customerError || !customer) {
      console.error("[Enquiry Customer Error]", customerError);
      return NextResponse.json(
        { error: "Could not save customer record. Please try again." },
        { status: 500 }
      );
    }

    // 2. Insert central enquiry (PostgreSQL trigger assigns unique HC-YYYY-XXXX)
    const { data: enquiry, error: enquiryError } = await admin
      .from("enquiries")
      .insert({
        booking_ref: "",
        customer_id: customer.id,
        enquiry_type: input.enquiry_type,
        status: "new",
        payment_status: "unpaid",
        source_page: input.source_page || "/",
        details: input.details,
      })
      .select("id, booking_ref")
      .single();

    if (enquiryError || !enquiry) {
      console.error("[Enquiry Insert Error]", enquiryError);
      return NextResponse.json(
        { error: "Could not register your enquiry. Please try again." },
        { status: 500 }
      );
    }

    // 3. Dispatch notifications (non-blocking fail-safe)
    await sendEnquiryNotifications({
      bookingRef: enquiry.booking_ref,
      enquiryType: input.enquiry_type,
      customerName: input.full_name,
      customerEmail: normalizedEmail,
      customerPhone: input.phone,
      details: input.details,
    });

    return NextResponse.json({
      ok: true,
      bookingRef: enquiry.booking_ref,
      message:
        "Thank you! Our travel specialist desk has received your enquiry and will respond shortly with a personalised itinerary and quotation.",
    });
  } catch (err) {
    console.error("[POST /api/enquiries Error]", err);
    return NextResponse.json(
      { error: "Unexpected error processing your enquiry." },
      { status: 500 }
    );
  }
}
