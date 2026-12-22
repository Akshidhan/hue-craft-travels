import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { requireStaff } from "@/lib/supabase/require-staff";

const ALLOWED_TABLES = new Set([
  "tour_packages",
  "vehicles",
  "testimonials",
  "faqs",
  "experiences",
  "visa_countries",
  "featured_destinations",
]);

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
  }
}

export async function GET(request: NextRequest) {
  const auth = await requireStaff();
  if (!auth.ok) return auth.response;

  const table = request.nextUrl.searchParams.get("table") || "tour_packages";
  if (!ALLOWED_TABLES.has(table)) {
    return NextResponse.json({ error: "Invalid table" }, { status: 400 });
  }

  const { data, error } = await auth.supabase
    .from(table)
    .select("*")
    .order("id", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data ?? []);
}

export async function POST(request: NextRequest) {
  const auth = await requireStaff();
  if (!auth.ok) return auth.response;

  const body = await request.json();
  const { table, record } = body;
  if (!ALLOWED_TABLES.has(table)) {
    return NextResponse.json({ error: "Invalid table" }, { status: 400 });
  }

  const { data, error } = await auth.supabase
    .from(table)
    .insert(record)
    .select("*")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  revalidateCatalogPaths(table);
  return NextResponse.json(data);
}

export async function PATCH(request: NextRequest) {
  const auth = await requireStaff();
  if (!auth.ok) return auth.response;

  const body = await request.json();
  const { table, id, patch } = body;
  if (!ALLOWED_TABLES.has(table)) {
    return NextResponse.json({ error: "Invalid table" }, { status: 400 });
  }

  const { data, error } = await auth.supabase
    .from(table)
    .update(patch)
    .eq("id", Number(id))
    .select("*")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  revalidateCatalogPaths(table);
  return NextResponse.json(data);
}

export async function DELETE(request: NextRequest) {
  const auth = await requireStaff();
  if (!auth.ok) return auth.response;

  const table = request.nextUrl.searchParams.get("table") || "";
  const id = Number(request.nextUrl.searchParams.get("id"));
  if (!ALLOWED_TABLES.has(table) || !Number.isFinite(id)) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { error } = await auth.supabase.from(table).delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  revalidateCatalogPaths(table);
  return NextResponse.json({ ok: true });
}
