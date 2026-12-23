"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Building2,
  ExternalLink,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { useAdminMeQuery } from "@/hooks/admin/use-admin";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

type StaffRole = "admin" | "staff" | "ticketing" | "visa_agent";

const ALL_STAFF: readonly StaffRole[] = [
  "admin",
  "staff",
  "ticketing",
  "visa_agent",
];
const MANAGERS: readonly StaffRole[] = ["admin", "staff"];
const ADMINS_ONLY: readonly StaffRole[] = ["admin"];

const ROLE_LABELS: Record<StaffRole, string> = {
  admin: "Administrator",
  staff: "Staff / Manager",
  ticketing: "Ticketing Officer",
  visa_agent: "Visa Agent",
};

const ADMIN_NAV: Array<{
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  exact?: boolean;
  allowedRoles: readonly StaffRole[];
}> = [
  {
    href: "/admin",
    label: "Overview",
    icon: LayoutDashboard,
    exact: true,
    allowedRoles: ALL_STAFF,
  },
  {
    href: "/admin/enquiries",
    label: "Enquiries & Bookings",
    icon: Inbox,
    allowedRoles: ALL_STAFF,
  },
  {
    href: "/admin/customers",
    label: "Customers CRM",
    icon: Users,
    allowedRoles: MANAGERS,
  },
  {
    href: "/admin/suppliers",
    label: "Suppliers",
    icon: Building2,
    allowedRoles: MANAGERS,
  },
  {
    href: "/admin/content",
    label: "Content & Media",
    icon: FolderKanban,
    allowedRoles: MANAGERS,
  },
  {
    href: "/admin/users",
    label: "User Accounts",
    icon: ShieldCheck,
    allowedRoles: ADMINS_ONLY,
  },
];

export function AdminShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: me } = useAdminMeQuery();

  // While role loads, show only universal tabs so restricted links never flash
  const visibleNav = ADMIN_NAV.filter((item) =>
    me ? item.allowedRoles.includes(me.role) : item.allowedRoles === ALL_STAFF
  );

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen bg-[#FAF7F2]">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between bg-[#0B3B2E] p-5 text-[#FAF7F2] lg:flex">
        <div>
          <Link href="/admin">
            <Logo variant="light" compact />
          </Link>
          <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E0B764]">
            {me ? ROLE_LABELS[me.role] : "Central Admin CRM"}
          </p>

          <nav className="mt-8 space-y-1.5">
            {visibleNav.map((item) => {
              const Icon = item.icon;
              const active = item.exact
                ? pathname === item.href
                : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-[#C6973F] font-semibold text-[#0B3B2E]"
                      : "text-[#FAF7F2]/80 hover:bg-[#125442] hover:text-white"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 border-t border-[#FAF7F2]/15 pt-4">
          {me && (
            <div className="mb-2 rounded-xl bg-[#082B21]/70 px-3.5 py-2.5">
              <p className="truncate text-xs font-semibold text-white">
                {me.full_name || me.email.split("@")[0]}
              </p>
              <p className="truncate text-[11px] text-[#FAF7F2]/65">
                {me.email}
              </p>
            </div>
          )}
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-[#FAF7F2]/80 transition-colors hover:bg-[#125442]"
          >
            <ExternalLink className="h-3.5 w-3.5 text-[#E0B764]" />
            View Public Site
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-[#FAF7F2]/80 transition-colors hover:bg-red-900/40"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Top Mobile Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E3D9C8] bg-white px-6 py-4">
          <div>
            <h1 className="font-display text-2xl font-semibold text-[#0B3B2E] sm:text-3xl">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs text-[#4E5D57]">{subtitle}</p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2 lg:hidden">
            {visibleNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-[#E3D9C8] px-3 py-1 text-xs font-semibold text-[#0B3B2E]"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-full bg-[#0B3B2E] px-3 py-1 text-xs font-semibold text-white"
            >
              Sign Out
            </button>
          </div>
        </header>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
