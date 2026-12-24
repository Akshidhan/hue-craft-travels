import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import {
  ADMIN_ONLY_ROLES,
  MANAGER_ROLES,
  requireStaff,
} from "@/lib/supabase/require-staff";
import {
  CONTENT_CREATE_SCHEMAS,
  CONTENT_PATCH_SCHEMAS,
  isAllowedContentTable,
  positiveIntIdSchema,
} from "@/lib/validation/admin";

function revalidateCatalogPaths(table: string) {
  revalidatePath("/");
  if (table === "visa_countries") {
    revalidatePath("/visa-services");
  } else if (table === "tour_packages") {
    revalidatePath("/international-tours");
    revalidatePath("/sri-lanka-tours");
    revalidatePath("/domestic-tours");
  } else if (table === "vehicles") {
    revalidatePath("/vehicles");
  } else if (table === "experiences") {
    revalidatePath("/experiences");
  } else if (table === "international_destinations") {
    revalidatePath("/international-tours");
    revalidatePath("/customise-trip");
  } else if (
    table === "sri_lanka_destinations" ||
    table === "sri_lanka_categories" ||
    table === "sri_lanka_category_places"
  ) {
    revalidatePath("/sri-lanka-tours");
    revalidatePath("/customise-trip");
  }
}

export async function GET(request: NextRequest) {
  const auth = await requireStaff(request, { allowedRoles: MANAGER_ROLES });
  if (!auth.ok) return auth.response;

  const table = request.nextUrl.searchParams.get("table") || "tour_packages";
  if (!isAllowedContentTable(table)) {
    return NextResponse.json({ error: "Invalid content table." }, { status: 400 });
  }

  const { data, error } = await auth.supabase
    .from(table)
    .select("*")
    .order("id", { ascending: false });

  if (error) {
    console.error(`[GET /api/admin/content:${table}]`, error.code);
    return NextResponse.json(
      { error: "Unable to load content items." },
      { status: 500 }
    );
  }
  return NextResponse.json(data ?? []);
}

export async function POST(request: NextRequest) {
  const auth = await requireStaff(request, { allowedRoles: MANAGER_ROLES });
  if (!auth.ok) return auth.response;

  let body: { table?: string; record?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const table = String(body.table || "");
  if (!isAllowedContentTable(table)) {
    return NextResponse.json({ error: "Invalid content table." }, { status: 400 });
  }

  const parsed = CONTENT_CREATE_SCHEMAS[table].safeParse(body.record);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid content fields." },
      { status: 400 }
    );
  }

  const { data, error } = await auth.supabase
    .from(table)
    .insert(parsed.data as Record<string, unknown>)
    .select("*")
    .single();

  if (error) {
    console.error(`[POST /api/admin/content:${table}]`, error.code);
    return NextResponse.json(
      { error: "Unable to create content record." },
      { status: 400 }
    );
  }
  revalidateCatalogPaths(table);
  return NextResponse.json(data);
}

export async function PATCH(request: NextRequest) {
  const auth = await requireStaff(request, { allowedRoles: MANAGER_ROLES });
  if (!auth.ok) return auth.response;

  let body: { table?: string; id?: unknown; patch?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const table = String(body.table || "");
  if (!isAllowedContentTable(table)) {
    return NextResponse.json({ error: "Invalid content table." }, { status: 400 });
  }

  const idParsed = positiveIntIdSchema.safeParse(body.id);
  if (!idParsed.success) {
    return NextResponse.json({ error: "Invalid record ID." }, { status: 400 });
  }

  const patchParsed = CONTENT_PATCH_SCHEMAS[table].safeParse(body.patch);
  if (!patchParsed.success || Object.keys(patchParsed.data).length === 0) {
    return NextResponse.json(
      {
        error:
          (!patchParsed.success && patchParsed.error.issues[0]?.message) ||
          "No valid update fields provided.",
      },
      { status: 400 }
    );
  }

  const { data, error } = await auth.supabase
    .from(table)
    .update(patchParsed.data as Record<string, unknown>)
    .eq("id", idParsed.data)
    .select("*")
    .single();

  if (error) {
    console.error(`[PATCH /api/admin/content:${table}]`, error.code);
    return NextResponse.json(
      { error: "Unable to update content record." },
      { status: 400 }
    );
  }
  revalidateCatalogPaths(table);
  return NextResponse.json(data);
}

export async function DELETE(request: NextRequest) {
  const auth = await requireStaff(request, { allowedRoles: ADMIN_ONLY_ROLES });
  if (!auth.ok) return auth.response;

  const table = request.nextUrl.searchParams.get("table") || "";
  const idParsed = positiveIntIdSchema.safeParse(
    request.nextUrl.searchParams.get("id")
  );
  if (!isAllowedContentTable(table) || !idParsed.success) {
    return NextResponse.json({ error: "Invalid delete request." }, { status: 400 });
  }

  const { error } = await auth.supabase
    .from(table)
    .delete()
    .eq("id", idParsed.data);

  if (error) {
    console.error(`[DELETE /api/admin/content:${table}]`, error.code);
    return NextResponse.json(
      { error: "Unable to delete content record." },
      { status: 400 }
    );
  }
  revalidateCatalogPaths(table);
  return NextResponse.json({ ok: true });
}
