import { NextResponse, type NextRequest } from "next/server";
import { requireStaff } from "@/lib/supabase/require-staff";

export async function GET() {
  const auth = await requireStaff();
  if (!auth.ok) return auth.response;

  const { data, error } = await auth.supabase
    .from("suppliers")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data ?? []);
}

export async function POST(request: NextRequest) {
  const auth = await requireStaff();
  if (!auth.ok) return auth.response;

  const body = await request.json();
  const { data, error } = await auth.supabase
    .from("suppliers")
    .insert({
      name: body.name,
      category: body.category,
      contact_person: body.contact_person || null,
      email: body.email || null,
      phone: body.phone || null,
      location: body.location || null,
      notes: body.notes || null,
      is_active: true,
    })
    .select("*")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json(data);
}

export async function PATCH(request: NextRequest) {
  const auth = await requireStaff();
  if (!auth.ok) return auth.response;

  const body = await request.json();
  const { id, ...rest } = body;
  const { data, error } = await auth.supabase
    .from("suppliers")
    .update(rest)
    .eq("id", Number(id))
    .select("*")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json(data);
}

export async function DELETE(request: NextRequest) {
  const auth = await requireStaff();
  if (!auth.ok) return auth.response;

  const id = Number(request.nextUrl.searchParams.get("id"));
  const { error } = await auth.supabase.from("suppliers").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
