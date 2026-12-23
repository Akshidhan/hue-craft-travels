import { NextResponse, type NextRequest } from "next/server";
import {
  createAdminClient,
  isSupabaseAdminConfigured,
} from "@/lib/supabase/admin";
import { feedbackSubmissionSchema } from "@/lib/validation/enquiries";
import { enforceRateLimit, getClientIp } from "@/lib/security/rate-limit";

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const rate = await enforceRateLimit({
      scope: "feedback",
      key: ip,
      maxRequests: 5,
      windowSeconds: 900,
    });

    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a few minutes and try again." },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const raw = await request.json();
    const parsed = feedbackSubmissionSchema.safeParse(raw);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message || "Please check your review fields.",
        },
        { status: 400 }
      );
    }

    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json(
        { error: "Submission could not be verified. Please refresh and try again." },
        { status: 400 }
      );
    }

    if (!isSupabaseAdminConfigured()) {
      console.error("[POST /api/feedback] Admin database client not configured.");
      return NextResponse.json(
        { error: "Online feedback submission is temporarily unavailable." },
        { status: 503 }
      );
    }

    const admin = createAdminClient();
    const { error } = await admin.from("testimonials").insert({
      customer_name: parsed.data.customer_name,
      origin_country: parsed.data.origin_country,
      trip_type: parsed.data.trip_type,
      rating: parsed.data.rating,
      quote: parsed.data.quote,
      is_approved: false,
    });

    if (error) {
      console.error("[POST /api/feedback] Insert failed:", error.code);
      return NextResponse.json(
        { error: "Could not save your feedback right now." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thank you! Your review has been submitted and will appear once verified by our team.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error saving feedback." },
      { status: 500 }
    );
  }
}
