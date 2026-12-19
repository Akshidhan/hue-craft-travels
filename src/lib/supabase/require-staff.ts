import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const STAFF_ROLES = new Set(["admin", "staff", "ticketing", "visa_agent"]);

export async function requireStaff() {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return {
      ok: false as const,
      response: NextResponse.json(
        { error: "Authentication required. Please sign in at /admin/login." },
        { status: 401 }
      ),
    };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, email, full_name, role")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile || !STAFF_ROLES.has(profile.role)) {
    return {
      ok: false as const,
      response: NextResponse.json(
        {
          error:
            "Staff role required. Promote your user's role to 'admin' in public.profiles via Supabase Studio.",
        },
        { status: 403 }
      ),
    };
  }

  return {
    ok: true as const,
    supabase,
    user,
    profile,
  };
}
