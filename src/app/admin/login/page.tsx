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

      // Full navigation guarantees fresh Supabase cookies are sent cleanly to src/proxy.ts
      window.location.assign("/admin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B3B2E] p-4">
      <div className="w-full max-w-md rounded-3xl border border-[#C6973F]/30 bg-[#FAF7F2] p-8 shadow-2xl">
        <div className="flex justify-center">
          <Logo variant="dark" />
        </div>
        <div className="mt-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F0EC] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0B3B2E]">
            <Lock className="h-3 w-3" /> Authorised Staff Portal
          </span>
          <h1 className="mt-3 font-display text-3xl font-semibold text-[#0B3B2E]">
            Admin CRM &amp; CMS Sign In
          </h1>
          <p className="mt-1 text-xs text-[#4E5D57]">
            Sign in with your Supabase staff account to manage bookings,
            quotations, customers, suppliers, and packages.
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
            <label className="block text-xs font-semibold text-[#17211E]">
              Staff Email
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@huecrafttravels.com"
              className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#17211E]">
              Password
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E]"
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
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0B3B2E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#125442] disabled:opacity-60"
          >
            <LogIn className="h-4 w-4 text-[#C6973F]" />
            {loading ? "Signing In..." : "Sign In to Dashboard"}
          </button>
        </form>

        <div className="mt-6 border-t border-[#E3D9C8] pt-4 text-center">
          <Link
            href="/"
            className="text-xs font-semibold text-[#0B3B2E] hover:underline"
          >
            ← Back to Public Website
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
