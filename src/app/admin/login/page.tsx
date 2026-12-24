"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Lock, LogIn } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { createClient } from "@/lib/supabase/client";

const STAFF_ROLES = new Set(["admin", "staff", "ticketing", "visa_agent"]);

function AdminLoginForm() {
  const searchParams = useSearchParams();
  const unauthorizedNotice = searchParams.get("reason") === "unauthorized";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const supabase = createClient();
      const { data: authData, error: signInError } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });
      if (signInError || !authData.user) {
        setError(signInError?.message || "Could not sign in.");
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", authData.user.id)
        .maybeSingle();

      if (profileError) {
        await supabase.auth.signOut();
        setError(
          `Signed in, but could not verify staff permissions (${profileError.message}).`
        );
        return;
      }

      if (!profile || !STAFF_ROLES.has(profile.role)) {
        await supabase.auth.signOut();
        setError(
          `This account has role "${profile?.role ?? "none"}" and does not have staff portal access. Promote it to "admin" in public.profiles.`
        );
        return;
      }

      window.location.assign("/admin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B3B2E] p-4">
      <div className="w-full max-w-md rounded-3xl border border-[#C9D6CE] bg-[#F7F5E9] p-8 shadow-2xl">
        <div className="flex justify-center">
          <Logo variant="dark" className="h-14" />
        </div>
        <div className="mt-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCE6DF] px-3.5 py-1 text-xs font-semibold text-[#0B3B2E]">
            <Lock className="h-3 w-3" /> Authorised staff portal
          </span>
          <h1 className="mt-3 font-display text-[36px] font-normal leading-tight text-[#0B3B2E]">
            Admin CRM sign in
          </h1>
          <p className="mt-1 text-[14px] text-[#14231C]/75">
            Sign in with your Supabase staff account to manage bookings,
            quotations, customers, suppliers, and catalog pricing.
          </p>
        </div>

        {unauthorizedNotice && !error && (
          <p className="mt-5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-900">
            Your current session does not have staff/admin access. Sign in with
            an authorised staff account (role: admin, staff, ticketing, or
            visa_agent).
          </p>
        )}

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label className="block text-[14px] font-semibold text-[#14231C]">
              Staff Email
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="elsewheretravelstours@gmail.com"
              className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E]"
            />
          </div>
          <div>
            <label className="block text-[14px] font-semibold text-[#14231C]">
              Password
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E]"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-main w-full disabled:opacity-60"
          >
            <LogIn className="h-4 w-4 text-[#E3B85C]" />
            {loading ? "Signing in..." : "Sign in to dashboard"}
          </button>
        </form>

        <div className="mt-6 border-t border-[#C9D6CE] pt-4 text-center">
          <Link
            href="/"
            className="text-[14px] font-semibold text-[#0B3B2E] hover:underline"
          >
            ← Back to public website
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0B3B2E]" />}>
      <AdminLoginForm />
    </Suspense>
  );
}
