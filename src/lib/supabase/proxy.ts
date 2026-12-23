import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import {
  canAccessAdminPath,
  type StaffRole,
} from "@/lib/supabase/require-staff";

const STAFF_ROLES = new Set<StaffRole>([
  "admin",
  "staff",
  "ticketing",
  "visa_agent",
]);

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    return supabaseResponse;
  }

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        supabaseResponse = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  // Verify JWT claims cryptographically (uses JWKS when asymmetric keys are active)
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;

  const { pathname } = request.nextUrl;
  const isAdminRoute = pathname.startsWith("/admin");
  const isAdminLogin = pathname === "/admin/login";

  const redirectWithCookies = (url: URL) => {
    const redirectResponse = NextResponse.redirect(url);
    supabaseResponse.cookies.getAll().forEach((cookie) => {
      redirectResponse.cookies.set(cookie);
    });
    return redirectResponse;
  };

  if (isAdminRoute && !isAdminLogin && !claims) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/admin/login";
    loginUrl.search = "";
    return redirectWithCookies(loginUrl);
  }

  if (isAdminRoute && claims) {
    const userId = typeof claims.sub === "string" ? claims.sub : null;
    const { data: profile, error: profileError } = userId
      ? await supabase
          .from("profiles")
          .select("role")
          .eq("id", userId)
          .maybeSingle()
      : { data: null, error: null };

    if (profileError && process.env.NODE_ENV !== "production") {
      console.error("[proxy] Failed to load staff profile:", profileError.message);
    }

    const staffRole =
      profile && STAFF_ROLES.has(profile.role as StaffRole)
        ? (profile.role as StaffRole)
        : null;
    const isStaff = Boolean(staffRole);

    if (!isAdminLogin && !isStaff) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/admin/login";
      loginUrl.search = "?reason=unauthorized";
      return redirectWithCookies(loginUrl);
    }

    if (isAdminLogin && isStaff) {
      const adminUrl = request.nextUrl.clone();
      adminUrl.pathname = "/admin";
      adminUrl.search = "";
      return redirectWithCookies(adminUrl);
    }

    if (!isAdminLogin && staffRole && !canAccessAdminPath(pathname, staffRole)) {
      const adminUrl = request.nextUrl.clone();
      adminUrl.pathname = "/admin";
      adminUrl.search = "";
      return redirectWithCookies(adminUrl);
    }
  }

  return supabaseResponse;
}
