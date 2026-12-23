import { NextResponse, type NextRequest } from "next/server";
import {
  createAdminClient,
  isSupabaseAdminConfigured,
} from "@/lib/supabase/admin";
import {
  enquirySubmissionSchema,
  isLikelySpam,
} from "@/lib/validation/enquiries";
import { enforceRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { sendEnquiryNotifications } from "@/lib/email";

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const rate = await enforceRateLimit({
      scope: "enquiries",
      key: ip,
      maxRequests: 10,
      windowSeconds: 600,
    });

    if (!rate.allowed) {
      return NextResponse.json(
        {
          error:
            "Too many requests. Please wait a few minutes or message us on WhatsApp.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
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
        {
          error:
            "Submission could not be verified. Please refresh and try again.",
        },
        { status: 400 }
      );
    }

    if (!isSupabaseAdminConfigured()) {
      console.error("[POST /api/enquiries] Admin database client not configured.");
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

    // 1. Lookup existing customer by email WITHOUT overwriting verified CRM contact details
    const { data: existingCustomer, error: lookupError } = await admin
      .from("customers")
      .select("id")
      .eq("email", normalizedEmail)
      .maybeSingle();

    if (lookupError) {
      console.error("[POST /api/enquiries] Customer lookup failed:", lookupError.code);
      return NextResponse.json(
        { error: "Could not save customer record. Please try again." },
        { status: 500 }
      );
    }

    let customerId = existingCustomer?.id;
    let isReturningCustomer = Boolean(customerId);

    if (!customerId) {
      const { data: createdCustomer, error: insertCustomerError } = await admin
        .from("customers")
        .insert({
          full_name: input.full_name,
          email: normalizedEmail,
          phone: input.phone,
          whatsapp: input.whatsapp || input.phone,
          nationality: input.nationality || null,
          preferred_currency: input.preferred_currency,
        })
        .select("id")
        .single();

      if (insertCustomerError) {
        // Handle concurrent duplicate-email insert race cleanly without overwriting
        if (insertCustomerError.code === "23505") {
          const { data: racedCustomer } = await admin
            .from("customers")
            .select("id")
            .eq("email", normalizedEmail)
            .maybeSingle();
          customerId = racedCustomer?.id;
          isReturningCustomer = Boolean(customerId);
        } else {
          console.error(
            "[POST /api/enquiries] Customer insert failed:",
            insertCustomerError.code
          );
          return NextResponse.json(
            { error: "Could not save customer record. Please try again." },
            { status: 500 }
          );
        }
      } else {
        customerId = createdCustomer?.id;
      }
    }

    if (!customerId) {
      return NextResponse.json(
        { error: "Could not save customer record. Please try again." },
        { status: 500 }
      );
    }

    // Preserve submitted contact details inside the enquiry record when an existing customer
    // submits again, so staff can review updates before modifying the master CRM record.
    const enquiryDetails: Record<string, unknown> = isReturningCustomer
      ? {
          ...input.details,
          submitted_contact: {
            full_name: input.full_name,
            phone: input.phone,
            whatsapp: input.whatsapp || input.phone,
            nationality: input.nationality || null,
            preferred_currency: input.preferred_currency,
          },
        }
      : input.details;

    // 2. Insert central enquiry (PostgreSQL trigger assigns unique EW-YYYY-XXXX)
    const { data: enquiry, error: enquiryError } = await admin
      .from("enquiries")
      .insert({
        booking_ref: "",
        customer_id: customerId,
        enquiry_type: input.enquiry_type,
        status: "new",
        payment_status: "unpaid",
        source_page: input.source_page || "/",
        details: enquiryDetails,
      })
      .select("id, booking_ref")
      .single();

    if (enquiryError || !enquiry) {
      console.error("[POST /api/enquiries] Enquiry insert failed:", enquiryError?.code);
      return NextResponse.json(
        { error: "Could not register your enquiry. Please try again." },
        { status: 500 }
      );
    }

    // 3. Dispatch notifications (non-blocking fail-safe, HTML-escaped)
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
  } catch {
    console.error("[POST /api/enquiries] Unexpected intake error.");
    return NextResponse.json(
      { error: "Unexpected error processing your enquiry." },
      { status: 500 }
    );
  }
}
