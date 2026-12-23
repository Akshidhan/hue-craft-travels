import { NextResponse, type NextRequest } from "next/server";
import {
  getScopedEnquiryType,
  requireStaff,
} from "@/lib/supabase/require-staff";

export async function GET(request: NextRequest) {
  const auth = await requireStaff(request);
  if (!auth.ok) return auth.response;

  const { searchParams } = request.nextUrl;
  const scopedType = getScopedEnquiryType(auth.profile.role);
  const type = scopedType ?? searchParams.get("type");
  const status = searchParams.get("status");
  const paymentStatus = searchParams.get("paymentStatus");
  const search = searchParams.get("search")?.trim().toLowerCase();

  let query = auth.supabase
    .from("enquiries")
    .select("*, customers(*)")
    .order("created_at", { ascending: false })
    .limit(200);

  if (type && type !== "all") query = query.eq("enquiry_type", type);
  if (status && status !== "all") query = query.eq("status", status);
  if (paymentStatus && paymentStatus !== "all") {
    query = query.eq("payment_status", paymentStatus);
  }

  const { data, error } = await query;
  if (error) {
    console.error("[GET /api/admin/enquiries]", error.code);
    return NextResponse.json(
      { error: "Unable to load enquiries." },
      { status: 500 }
    );
  }

  let rows = data ?? [];
  if (search) {
    rows = rows.filter((r) => {
      const cust = r.customers as
        | { full_name?: string; email?: string; phone?: string }
        | null;
      return (
        r.booking_ref.toLowerCase().includes(search) ||
        cust?.full_name?.toLowerCase().includes(search) ||
        cust?.email?.toLowerCase().includes(search) ||
        cust?.phone?.toLowerCase().includes(search)
      );
    });
  }

  return NextResponse.json(rows);
}
