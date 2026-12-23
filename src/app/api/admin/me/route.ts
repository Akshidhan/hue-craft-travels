import { NextResponse, type NextRequest } from "next/server";
import {
  getScopedEnquiryType,
  requireStaff,
} from "@/lib/supabase/require-staff";

export async function GET(request: NextRequest) {
  const auth = await requireStaff(request);
  if (!auth.ok) return auth.response;

  return NextResponse.json({
    id: auth.profile.id,
    email: auth.profile.email || auth.user.email || "",
    full_name: auth.profile.full_name,
    role: auth.profile.role,
    scopedEnquiryType: getScopedEnquiryType(auth.profile.role),
  });
}
