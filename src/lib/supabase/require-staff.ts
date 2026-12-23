import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export type StaffRole = "admin" | "staff" | "ticketing" | "visa_agent";

export const ALL_STAFF_ROLES: readonly StaffRole[] = [
  "admin",
  "staff",
  "ticketing",
  "visa_agent",
];

export const ADMIN_ONLY_ROLES: readonly StaffRole[] = ["admin"];

export const MANAGER_ROLES: readonly StaffRole[] = ["admin", "staff"];

export type ScopedEnquiryType = "flight" | "visa";

/**
 * Returns the enforced enquiry_type scope for specialist desk roles,
 * or null for full-access roles (admin, staff).
 */
export function getScopedEnquiryType(role: StaffRole): ScopedEnquiryType | null {
  if (role === "ticketing") return "flight";
  if (role === "visa_agent") return "visa";
  return null;
}

/**
 * Route-level authorization matrix for /admin/** pages.
 * - /admin/users**: admin only
 * - /admin/customers**, /admin/suppliers**, /admin/content**: admin & staff
 * - /admin, /admin/enquiries**: all staff roles
 */
export function canAccessAdminPath(pathname: string, role: StaffRole): boolean {
  if (pathname === "/admin/users" || pathname.startsWith("/admin/users/")) {
    return role === "admin";
  }
  if (
    pathname === "/admin/customers" ||
    pathname.startsWith("/admin/customers/") ||
    pathname === "/admin/suppliers" ||
    pathname.startsWith("/admin/suppliers/") ||
    pathname === "/admin/content" ||
    pathname.startsWith("/admin/content/")
  ) {
    return role === "admin" || role === "staff";
  }
  return true;
}

const STATE_CHANGING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

/**
 * Defense-in-depth CSRF check for cookie-authenticated state-changing endpoints:
 * verifies Sec-Fetch-Site and Origin against the request Host.
 */
export function verifySameOriginRequest(request: NextRequest): boolean {
  if (!STATE_CHANGING_METHODS.has(request.method.toUpperCase())) {
    return true;
  }

  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") {
    return false;
  }

  const origin = request.headers.get("origin");
  if (origin) {
    const expectedHost =
      request.headers.get("x-forwarded-host") || request.headers.get("host");
    if (!expectedHost) return false;
    try {
      const originHost = new URL(origin).host;
      if (originHost.toLowerCase() !== expectedHost.toLowerCase()) {
        return false;
      }
    } catch {
      return false;
    }
  }

  return true;
}

export interface RequireStaffOptions {
  allowedRoles?: readonly StaffRole[];
}

export async function requireStaff(
  request?: NextRequest,
  options: RequireStaffOptions = {}
) {
  if (request && !verifySameOriginRequest(request)) {
    return {
      ok: false as const,
      response: NextResponse.json(
        { error: "Cross-origin state-changing request rejected." },
        { status: 403 }
      ),
    };
  }

  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return {
      ok: false as const,
      response: NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      ),
    };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, email, full_name, role")
    .eq("id", user.id)
    .maybeSingle();

  const allowed = new Set<string>(options.allowedRoles ?? ALL_STAFF_ROLES);

  if (!profile || !allowed.has(profile.role)) {
    return {
      ok: false as const,
      response: NextResponse.json(
        { error: "Forbidden: insufficient permissions." },
        { status: 403 }
      ),
    };
  }

  return {
    ok: true as const,
    supabase,
    user,
    profile: profile as {
      id: string;
      email: string;
      full_name: string;
      role: StaffRole;
    },
  };
}
