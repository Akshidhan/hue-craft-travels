import { NextResponse, type NextRequest } from "next/server";
import { requireStaff } from "@/lib/supabase/require-staff";

interface Context {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, context: Context) {
  const auth = await requireStaff();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const enquiryId = Number(id);
  if (!Number.isFinite(enquiryId)) {
    return NextResponse.json({ error: "Invalid enquiry ID" }, { status: 400 });
  }

  const [
    { data: enquiry, error },
    { data: quotations },
    { data: logs },
    { data: payments },
  ] = await Promise.all([
    auth.supabase
      .from("enquiries")
      .select("*, customers(*)")
      .eq("id", enquiryId)
      .maybeSingle(),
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

  if (error || !enquiry) {
    return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
  }

  return NextResponse.json({
    enquiry,
    quotations: quotations ?? [],
    communicationLogs: logs ?? [],
    payments: payments ?? [],
  });
}

export async function PATCH(request: NextRequest, context: Context) {
  const auth = await requireStaff();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const enquiryId = Number(id);
  const body = await request.json();

  const patch: Record<string, unknown> = {};
  if (body.status) patch.status = body.status;
  if (body.payment_status) patch.payment_status = body.payment_status;
  if (body.assigned_to !== undefined) patch.assigned_to = body.assigned_to;

  const { data, error } = await auth.supabase
    .from("enquiries")
    .update(patch)
    .eq("id", enquiryId)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json(data);
}

export async function POST(request: NextRequest, context: Context) {
  const auth = await requireStaff();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const enquiryId = Number(id);
  const body = await request.json();

  if (body.action === "add_quotation") {
    const { data, error } = await auth.supabase
      .from("quotations")
      .insert({
        enquiry_id: enquiryId,
        quote_number: "",
        amount: Number(body.amount) || 0,
        currency: body.currency === "LKR" ? "LKR" : "USD",
        summary: body.summary || "",
        valid_until: body.valid_until || null,
        status: body.status || "sent",
      })
      .select("*")
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });

    await auth.supabase
      .from("enquiries")
      .update({ status: "quoted" })
      .eq("id", enquiryId);

    return NextResponse.json(data);
  }

  if (body.action === "add_communication") {
    const { data, error } = await auth.supabase
      .from("communication_logs")
      .insert({
        enquiry_id: enquiryId,
        staff_id: auth.user.id,
        channel: body.channel || "internal_note",
        summary: body.summary || "",
      })
      .select("*")
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json(data);
  }

  if (body.action === "add_payment") {
    const { data, error } = await auth.supabase
      .from("payment_records")
      .insert({
        enquiry_id: enquiryId,
        amount: Number(body.amount) || 0,
        currency: body.currency === "LKR" ? "LKR" : "USD",
        method: body.method || "bank_transfer",
        status: body.status || "confirmed",
        reference_no: body.reference_no || null,
        paid_at: body.status === "confirmed" ? new Date().toISOString() : null,
      })
      .select("*")
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });

    if (body.new_payment_status) {
      await auth.supabase
        .from("enquiries")
        .update({ payment_status: body.new_payment_status })
        .eq("id", enquiryId);
    }

    return NextResponse.json(data);
  }

  return NextResponse.json({ error: "Unsupported action" }, { status: 400 });
}
