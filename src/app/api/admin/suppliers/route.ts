import { NextResponse, type NextRequest } from "next/server";
import {
  ADMIN_ONLY_ROLES,
  MANAGER_ROLES,
  requireStaff,
} from "@/lib/supabase/require-staff";
import {
  adminSupplierCreateSchema,
  adminSupplierPatchSchema,
  positiveIntIdSchema,
} from "@/lib/validation/admin";

export async function GET(request: NextRequest) {
  const auth = await requireStaff(request, { allowedRoles: MANAGER_ROLES });
  if (!auth.ok) return auth.response;

  const { data, error } = await auth.supabase
    .from("suppliers")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[GET /api/admin/suppliers]", error.code);
    return NextResponse.json(
      { error: "Unable to load suppliers." },
      { status: 500 }
    );
  }
  return NextResponse.json(data ?? []);
}

export async function POST(request: NextRequest) {
  const auth = await requireStaff(request, { allowedRoles: ADMIN_ONLY_ROLES });
  if (!auth.ok) return auth.response;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = adminSupplierCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid supplier details." },
      { status: 400 }
    );
  }

  const { data, error } = await auth.supabase
    .from("suppliers")
    .insert({
      name: parsed.data.name,
      category: parsed.data.category,
      contact_person: parsed.data.contact_person || null,
      email: parsed.data.email || null,
      phone: parsed.data.phone || null,
      location: parsed.data.location || null,
      notes: parsed.data.notes || null,
      is_active: true,
    })
    .select("*")
    .single();

  if (error) {
    console.error("[POST /api/admin/suppliers]", error.code);
    return NextResponse.json(
      { error: "Unable to create supplier." },
      { status: 400 }
    );
  }
  return NextResponse.json(data);
}

export async function PATCH(request: NextRequest) {
  const auth = await requireStaff(request, { allowedRoles: ADMIN_ONLY_ROLES });
  if (!auth.ok) return auth.response;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = adminSupplierPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid supplier update." },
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
    .from("suppliers")
    .update(patch)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    console.error("[PATCH /api/admin/suppliers]", error.code);
    return NextResponse.json(
      { error: "Unable to update supplier." },
      { status: 400 }
    );
  }
  return NextResponse.json(data);
}

export async function DELETE(request: NextRequest) {
  const auth = await requireStaff(request, { allowedRoles: ADMIN_ONLY_ROLES });
  if (!auth.ok) return auth.response;

  const idParsed = positiveIntIdSchema.safeParse(
    request.nextUrl.searchParams.get("id")
  );
  if (!idParsed.success) {
    return NextResponse.json({ error: "Invalid supplier ID." }, { status: 400 });
  }

  const { error } = await auth.supabase
    .from("suppliers")
    .delete()
    .eq("id", idParsed.data);

  if (error) {
    console.error("[DELETE /api/admin/suppliers]", error.code);
    return NextResponse.json(
      { error: "Unable to delete supplier." },
      { status: 400 }
    );
  }
  return NextResponse.json({ ok: true });
}
