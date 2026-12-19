import { NextResponse, type NextRequest } from "next/server";
import { requireStaff } from "@/lib/supabase/require-staff";

export async function GET(request: NextRequest) {
  const auth = await requireStaff();
  if (!auth.ok) return auth.response;

  const search = request.nextUrl.searchParams.get("search")?.trim().toLowerCase();

  const { data, error } = await auth.supabase
    .from("customers")
    .select("*, enquiries(id, booking_ref, enquiry_type, status, payment_status, created_at)")
    .order("created_at", { ascending: false })
    .limit(200);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  let rows = data ?? [];
  if (search) {
    rows = rows.filter(
      (c) =>
        c.full_name.toLowerCase().includes(search) ||
        c.email.toLowerCase().includes(search) ||
        (c.phone || "").toLowerCase().includes(search)
    );
  }

  return NextResponse.json(rows);
}

export async function PATCH(request: NextRequest) {
  const auth = await requireStaff();
  if (!auth.ok) return auth.response;

  const body = await request.json();
  const { id, notes, nationality, preferred_currency } = body;

  const { data, error } = await auth.supabase
    .from("customers")
    .update({ notes, nationality, preferred_currency })
    .eq("id", Number(id))
    .select("*")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json(data);
}
