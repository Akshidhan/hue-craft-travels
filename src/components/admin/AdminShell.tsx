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
    <div className="flex min-h-screen bg-[#F7F5E9]">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between bg-[#0B3B2E] p-5 text-[#F7F5E9] lg:flex">
        <div>
          <Link href="/admin" className="block">
            <Logo variant="light" className="h-12" />
          </Link>
          <p className="mt-3 text-[13px] font-medium text-[#E3B85C]">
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
                    "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[15px] font-medium transition-colors",
                    active
                      ? "bg-[#C6923C] font-semibold text-[#14231C]"
                      : "text-[#F7F5E9]/85 hover:bg-[#072B21] hover:text-white"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 border-t border-[#F7F5E9]/15 pt-4">
          {me && (
            <div className="mb-2 rounded-xl bg-[#072B21] px-3.5 py-2.5">
              <p className="truncate text-xs font-semibold text-[#F7F5E9]">
                {me.full_name || me.email.split("@")[0]}
              </p>
              <p className="truncate text-[11px] text-[#F7F5E9]/70">
                {me.email}
              </p>
            </div>
          )}
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-[#F7F5E9]/85 transition-colors hover:bg-[#072B21]"
          >
            <ExternalLink className="h-3.5 w-3.5 text-[#E3B85C]" />
            View Public Site
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-[#F7F5E9]/85 transition-colors hover:bg-red-900/40"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C9D6CE] bg-white px-6 py-4">
          <div>
            <h1 className="font-display text-[32px] font-normal leading-tight text-[#0B3B2E] sm:text-[38px]">
              {title}
            </h1>
            {subtitle && (
              <p className="text-[14px] text-[#14231C]/75">{subtitle}</p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2 lg:hidden">
            {visibleNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-[#C9D6CE] px-3 py-1 text-xs font-semibold text-[#0B3B2E]"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-full bg-[#0B3B2E] px-3 py-1 text-xs font-semibold text-[#F7F5E9]"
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
