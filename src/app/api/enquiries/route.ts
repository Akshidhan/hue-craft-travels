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
  if (rateBucket.size > 500) {
    for (const [key, value] of rateBucket.entries()) {
      if (value.resetAt < now) rateBucket.delete(key);
    }
  }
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

    // Reject populated honeypot bots cleanly without fabricating a booking reference
    if (isLikelySpam(input)) {
      return NextResponse.json(
        { error: "Submission could not be verified. Please refresh and try again." },
        { status: 400 }
      );
    }

    if (!isSupabaseAdminConfigured()) {
      console.error("[POST /api/enquiries] SUPABASE_SECRET_KEY is not configured.");
      return NextResponse.json(
        {
          error:
            "Online enquiry intake is temporarily unavailable. Please contact our Colombo desk directly via WhatsApp or email.",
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
        "Enquiry logged with our Colombo travel desk. Keep your reference number handy for email or WhatsApp follow-up.",
    });
  } catch (err) {
    console.error("[POST /api/enquiries Error]", err);
    return NextResponse.json(
      { error: "Unexpected error processing your enquiry." },
      { status: 500 }
    );
  }
}
