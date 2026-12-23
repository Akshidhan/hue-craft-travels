import { NextResponse, type NextRequest } from "next/server";
import { requireStaff } from "@/lib/supabase/require-staff";

export async function GET(request: NextRequest) {
  const auth = await requireStaff(request);
  if (!auth.ok) return auth.response;

  const { supabase } = auth;

  const [
    { data: enquiries },
    { count: customersCount },
    { count: suppliersCount },
    { count: toursCount },
    { count: pendingTestimonials },
  ] = await Promise.all([
    supabase
      .from("enquiries")
      .select("id, booking_ref, enquiry_type, status, payment_status, created_at, customers(full_name, email)")
      .order("created_at", { ascending: false })
      .limit(200),
    supabase.from("customers").select("id", { count: "exact", head: true }),
    supabase.from("suppliers").select("id", { count: "exact", head: true }),
    supabase.from("tour_packages").select("id", { count: "exact", head: true }),
    supabase
      .from("testimonials")
      .select("id", { count: "exact", head: true })
      .eq("is_approved", false),
  ]);

  const list = enquiries ?? [];
  const byStatus: Record<string, number> = {};
  const byType: Record<string, number> = {};

  for (const row of list) {
    byStatus[row.status] = (byStatus[row.status] || 0) + 1;
    byType[row.enquiry_type] = (byType[row.enquiry_type] || 0) + 1;
  }

  return NextResponse.json({
    totalEnquiries: list.length,
    newEnquiries: byStatus.new || 0,
    quotedEnquiries: byStatus.quoted || 0,
    confirmedBookings: byStatus.confirmed || 0,
    customersCount: customersCount || 0,
    suppliersCount: suppliersCount || 0,
    toursCount: toursCount || 0,
    pendingTestimonials: pendingTestimonials || 0,
    byStatus,
    byType,
    recentEnquiries: list.slice(0, 8),
  });
}
