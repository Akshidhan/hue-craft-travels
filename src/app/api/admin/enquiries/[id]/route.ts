import { NextResponse, type NextRequest } from "next/server";
import {
  getScopedEnquiryType,
  requireStaff,
} from "@/lib/supabase/require-staff";
import {
  adminEnquiryActionSchema,
  adminEnquiryPatchSchema,
  positiveIntIdSchema,
} from "@/lib/validation/admin";

interface Context {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: Context) {
  const auth = await requireStaff(request);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const idParsed = positiveIntIdSchema.safeParse(id);
  if (!idParsed.success) {
    return NextResponse.json({ error: "Invalid enquiry ID." }, { status: 400 });
  }
  const enquiryId = idParsed.data;
  const scopedType = getScopedEnquiryType(auth.profile.role);

  const { data: enquiry, error } = await auth.supabase
    .from("enquiries")
    .select("*, customers(*)")
    .eq("id", enquiryId)
    .maybeSingle();

  if (error || !enquiry) {
    return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  }

  if (scopedType && enquiry.enquiry_type !== scopedType) {
    return NextResponse.json(
      { error: "Forbidden: this enquiry belongs to another department." },
      { status: 403 }
    );
  }

  const [{ data: quotations }, { data: logs }, { data: payments }] =
    await Promise.all([
      auth.supabase
        .from("quotations")
        .select("*")
        .eq("enquiry_id", enquiryId)
        .order("created_at", { ascending: false }),
      auth.supabase
        .from("communication_logs")
        .select("*, profiles(full_name, email)")
        .eq("enquiry_id", enquiryId)
        .order("created_at", { ascending: false }),
      auth.supabase
        .from("payment_records")
        .select("*")
        .eq("enquiry_id", enquiryId)
        .order("created_at", { ascending: false }),
    ]);

  return NextResponse.json({
    enquiry,
    quotations: quotations ?? [],
    communicationLogs: logs ?? [],
    payments: payments ?? [],
  });
}

export async function PATCH(request: NextRequest, context: Context) {
  const auth = await requireStaff(request);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const idParsed = positiveIntIdSchema.safeParse(id);
  if (!idParsed.success) {
    return NextResponse.json({ error: "Invalid enquiry ID." }, { status: 400 });
  }

  const scopedType = getScopedEnquiryType(auth.profile.role);
  if (scopedType) {
    const { data: target } = await auth.supabase
      .from("enquiries")
      .select("enquiry_type")
      .eq("id", idParsed.data)
      .maybeSingle();
    if (!target) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }
    if (target.enquiry_type !== scopedType) {
      return NextResponse.json(
        { error: "Forbidden: this enquiry belongs to another department." },
        { status: 403 }
      );
    }
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = adminEnquiryPatchSchema.safeParse(body);
  if (!parsed.success || Object.keys(parsed.data).length === 0) {
    return NextResponse.json(
      {
        error:
          (!parsed.success && parsed.error.issues[0]?.message) ||
          "No valid update fields provided.",
      },
      { status: 400 }
    );
  }

  // Payment status changes are restricted to admin role for least-privilege financial control
  if (parsed.data.payment_status && auth.profile.role !== "admin") {
    return NextResponse.json(
      { error: "Forbidden: only administrators may update payment status." },
      { status: 403 }
    );
  }

  const { data, error } = await auth.supabase
    .from("enquiries")
    .update(parsed.data)
    .eq("id", idParsed.data)
    .select("*")
    .single();

  if (error) {
    console.error("[PATCH /api/admin/enquiries/[id]]", error.code);
    return NextResponse.json(
      { error: "Unable to update enquiry." },
      { status: 400 }
    );
  }

  return NextResponse.json(data);
}

export async function POST(request: NextRequest, context: Context) {
  const auth = await requireStaff(request);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const idParsed = positiveIntIdSchema.safeParse(id);
  if (!idParsed.success) {
    return NextResponse.json({ error: "Invalid enquiry ID." }, { status: 400 });
  }
  const enquiryId = idParsed.data;

  const scopedType = getScopedEnquiryType(auth.profile.role);
  if (scopedType) {
    const { data: target } = await auth.supabase
      .from("enquiries")
      .select("enquiry_type")
      .eq("id", enquiryId)
      .maybeSingle();
    if (!target) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }
    if (target.enquiry_type !== scopedType) {
      return NextResponse.json(
        { error: "Forbidden: this enquiry belongs to another department." },
        { status: 403 }
      );
    }
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = adminEnquiryActionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid action payload." },
      { status: 400 }
    );
  }

  const payload = parsed.data;

  if (payload.action === "add_quotation") {
    const { data, error } = await auth.supabase
      .from("quotations")
      .insert({
        enquiry_id: enquiryId,
        quote_number: "",
        amount: payload.amount,
        currency: payload.currency,
        summary: payload.summary,
        valid_until: payload.valid_until || null,
        status: payload.status,
      })
      .select("*")
      .single();

    if (error) {
      console.error("[POST /api/admin/enquiries/[id]:quotation]", error.code);
      return NextResponse.json(
        { error: "Unable to create quotation." },
        { status: 400 }
      );
    }

    await auth.supabase
      .from("enquiries")
      .update({ status: "quoted" })
      .eq("id", enquiryId);

    return NextResponse.json(data);
  }

  if (payload.action === "add_communication") {
    const { data, error } = await auth.supabase
      .from("communication_logs")
      .insert({
        enquiry_id: enquiryId,
        staff_id: auth.user.id,
        channel: payload.channel,
        summary: payload.summary,
      })
      .select("*")
      .single();

    if (error) {
      console.error("[POST /api/admin/enquiries/[id]:comm]", error.code);
      return NextResponse.json(
        { error: "Unable to save communication log." },
        { status: 400 }
      );
    }
    return NextResponse.json(data);
  }

  // Recording financial payment records requires administrator privileges
  if (auth.profile.role !== "admin") {
    return NextResponse.json(
      { error: "Forbidden: only administrators may record payments." },
      { status: 403 }
    );
  }

  const { data, error } = await auth.supabase
    .from("payment_records")
    .insert({
      enquiry_id: enquiryId,
      amount: payload.amount,
      currency: payload.currency,
      method: payload.method,
      status: payload.status,
      reference_no: payload.reference_no || null,
      paid_at: payload.status === "confirmed" ? new Date().toISOString() : null,
    })
    .select("*")
    .single();

  if (error) {
    console.error("[POST /api/admin/enquiries/[id]:payment]", error.code);
    return NextResponse.json(
      { error: "Unable to record payment." },
      { status: 400 }
    );
  }

  if (payload.new_payment_status) {
    await auth.supabase
      .from("enquiries")
      .update({ payment_status: payload.new_payment_status })
      .eq("id", enquiryId);
  }

  return NextResponse.json(data);
}
