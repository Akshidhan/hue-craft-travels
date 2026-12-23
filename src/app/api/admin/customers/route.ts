import { NextResponse, type NextRequest } from "next/server";
import { MANAGER_ROLES, requireStaff } from "@/lib/supabase/require-staff";
import { adminCustomerPatchSchema } from "@/lib/validation/admin";

export async function GET(request: NextRequest) {
  const auth = await requireStaff(request, { allowedRoles: MANAGER_ROLES });
  if (!auth.ok) return auth.response;

  const search = request.nextUrl.searchParams.get("search")?.trim().toLowerCase();

  const { data, error } = await auth.supabase
    .from("customers")
    .select(
      "*, enquiries(id, booking_ref, enquiry_type, status, payment_status, created_at)"
    )
    .order("created_at", { ascending: false })
    .limit(200);

  if (error) {
    console.error("[GET /api/admin/customers]", error.code);
    return NextResponse.json(
      { error: "Unable to load customers." },
      { status: 500 }
    );
  }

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
  const auth = await requireStaff(request, { allowedRoles: MANAGER_ROLES });
  if (!auth.ok) return auth.response;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = adminCustomerPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid customer fields." },
      { status: 400 }
    );
  }

  const { id, ...patch } = parsed.data;
  if (Object.keys(patch).length === 0) {
    return NextResponse.json(
      { error: "No update fields provided." },
      { status: 400 }
    );
  }

  const { data, error } = await auth.supabase
    .from("customers")
    .update(patch)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    console.error("[PATCH /api/admin/customers]", error.code);
    return NextResponse.json(
      { error: "Unable to update customer record." },
      { status: 400 }
    );
  }
  return NextResponse.json(data);
}
