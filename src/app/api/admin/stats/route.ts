import { NextResponse, type NextRequest } from "next/server";
import {
  getScopedEnquiryType,
  requireStaff,
} from "@/lib/supabase/require-staff";

export async function GET(request: NextRequest) {
  const auth = await requireStaff(request);
  if (!auth.ok) return auth.response;

  const { supabase, profile } = auth;
  const scopedType = getScopedEnquiryType(profile.role);

  let enquiriesQuery = supabase
    .from("enquiries")
    .select(
      "id, booking_ref, enquiry_type, status, payment_status, created_at, customers(full_name, email)"
    )
    .order("created_at", { ascending: false })
    .limit(200);

  if (scopedType) {
    enquiriesQuery = enquiriesQuery.eq("enquiry_type", scopedType);
  }

  const isManager = profile.role === "admin" || profile.role === "staff";

  const [
    { data: enquiries },
    customersRes,
    suppliersRes,
    toursRes,
    pendingTestimonialsRes,
  ] = await Promise.all([
    enquiriesQuery,
    isManager
      ? supabase.from("customers").select("id", { count: "exact", head: true })
      : Promise.resolve({ count: null }),
    isManager
      ? supabase.from("suppliers").select("id", { count: "exact", head: true })
      : Promise.resolve({ count: null }),
    isManager
      ? supabase
          .from("tour_packages")
          .select("id", { count: "exact", head: true })
      : Promise.resolve({ count: null }),
    isManager
      ? supabase
          .from("testimonials")
          .select("id", { count: "exact", head: true })
          .eq("is_approved", false)
      : Promise.resolve({ count: null }),
  ]);

  const list = enquiries ?? [];
  const byStatus: Record<string, number> = {};
  const byType: Record<string, number> = {};

  for (const row of list) {
    byStatus[row.status] = (byStatus[row.status] || 0) + 1;
    byType[row.enquiry_type] = (byType[row.enquiry_type] || 0) + 1;
  }

  return NextResponse.json({
    role: profile.role,
    scopedEnquiryType: scopedType,
    totalEnquiries: list.length,
    newEnquiries: byStatus.new || 0,
    quotedEnquiries: byStatus.quoted || 0,
    confirmedBookings: byStatus.confirmed || 0,
    customersCount: customersRes.count,
    suppliersCount: suppliersRes.count,
    toursCount: toursRes.count,
    pendingTestimonials: pendingTestimonialsRes.count,
    byStatus,
    byType,
    recentEnquiries: list.slice(0, 8),
  });
}
