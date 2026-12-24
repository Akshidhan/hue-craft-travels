"use client";

import { useMemo, useState } from "react";
import {
  Ban,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  MailCheck,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  useAdminUserMutations,
  useAdminUsersQuery,
} from "@/hooks/admin/use-admin";
import { cn } from "@/lib/utils";
import type { AdminUserRecord, UserRole } from "@/types/domain";

const ROLE_OPTIONS: Array<{
  value: UserRole;
  label: string;
  hint: string;
}> = [
  {
    value: "admin",
    label: "Administrator",
    hint: "Full control: user accounts, suppliers, payment records, content & deletions.",
  },
  {
    value: "staff",
    label: "Staff / Manager",
    hint: "Manage enquiries, quotes, customers, website content, media & reviews.",
  },
  {
    value: "ticketing",
    label: "Ticketing Officer",
    hint: "Handle enquiries, create quotes & log customer communications.",
  },
  {
    value: "visa_agent",
    label: "Visa Agent",
    hint: "Manage visa & travel enquiries, quotations & client communications.",
  },
  {
    value: "customer",
    label: "Customer (No Admin Access)",
    hint: "Standard account with no access to the Staff Admin Portal.",
  },
];

function generateStrongPassword(length = 14): string {
  const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const lower = "abcdefghijkmnopqrstuvwxyz";
  const digits = "23456789";
  const symbols = "!@#$%&*-_";
  const all = upper + lower + digits + symbols;

  const bytes = new Uint32Array(length);
  crypto.getRandomValues(bytes);

  const chars = [
    upper[bytes[0] % upper.length],
    lower[bytes[1] % lower.length],
    digits[bytes[2] % digits.length],
    symbols[bytes[3] % symbols.length],
  ];

  for (let i = 4; i < length; i += 1) {
    chars.push(all[bytes[i] % all.length]);
  }

  // Fisher-Yates shuffle using crypto randomness
  const shuffleBytes = new Uint32Array(chars.length);
  crypto.getRandomValues(shuffleBytes);
  for (let i = chars.length - 1; i > 0; i -= 1) {
    const j = shuffleBytes[i] % (i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}

function formatShortDate(iso: string | null): string {
  if (!iso) return "Never";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [verifiedFilter, setVerifiedFilter] = useState<string>("all");

  // Query all accounts once for accurate KPI totals, filter client-side for instant search
  const { data: allUsers = [], isLoading, error } = useAdminUsersQuery();
  const { create, update, remove } = useAdminUserMutations();

  // Create form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [copiedPassword, setCopiedPassword] = useState(false);
  const [role, setRole] = useState<UserRole>("staff");
  const [autoVerifyEmail, setAutoVerifyEmail] = useState(true);
  const [formNotice, setFormNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Per-row action state
  const [actionNotice, setActionNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [busyUserId, setBusyUserId] = useState<string | null>(null);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editFullName, setEditFullName] = useState("");
  const [editPassword, setEditPassword] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const stats = useMemo(() => {
    const total = allUsers.length;
    const verified = allUsers.filter((u) => u.email_verified).length;
    const unverified = total - verified;
    const staffCount = allUsers.filter((u) => u.role !== "customer").length;
    return { total, verified, unverified, staffCount };
  }, [allUsers]);

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allUsers.filter((u) => {
      if (q) {
        const match =
          u.email.toLowerCase().includes(q) ||
          u.full_name.toLowerCase().includes(q);
        if (!match) return false;
      }
      if (roleFilter !== "all" && u.role !== roleFilter) return false;
      if (verifiedFilter === "verified" && !u.email_verified) return false;
      if (verifiedFilter === "unverified" && u.email_verified) return false;
      return true;
    });
  }, [allUsers, search, roleFilter, verifiedFilter]);

  const selectedRoleHint =
    ROLE_OPTIONS.find((opt) => opt.value === role)?.hint ?? "";

  function handleGeneratePassword() {
    const generated = generateStrongPassword(14);
    setPassword(generated);
    setShowPassword(true);
    setCopiedPassword(false);
  }

  async function handleCopyPassword() {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setCopiedPassword(true);
      setTimeout(() => setCopiedPassword(false), 2000);
    } catch {
      // Clipboard API unavailable in non-HTTPS contexts
    }
  }

  function handleCreateUser(e: React.FormEvent) {
    e.preventDefault();
    setFormNotice(null);

    create.mutate(
      {
        email: email.trim(),
        full_name: fullName.trim(),
        password,
        role,
        email_confirm: autoVerifyEmail,
      },
      {
        onSuccess: (created) => {
          setFormNotice({
            type: "success",
            text: `Account created for ${created.email} (${created.email_verified ? "Email Verified" : "Email Unverified"}, role: ${created.role}).`,
          });
          setFullName("");
          setEmail("");
          setPassword("");
          setShowPassword(false);
          setCopiedPassword(false);
          setRole("staff");
          setAutoVerifyEmail(true);
        },
        onError: (err) => {
          setFormNotice({
            type: "error",
            text: err instanceof Error ? err.message : "Could not create account.",
          });
        },
      }
    );
  }

  function handleQuickUpdate(
    user: AdminUserRecord,
    patch: {
      full_name?: string;
      role?: UserRole;
      email_confirm?: boolean;
      password?: string;
      is_suspended?: boolean;
    },
    successText: string
  ) {
    setActionNotice(null);
    setBusyUserId(user.id);
    update.mutate(
      { id: user.id, ...patch },
      {
        onSuccess: () => {
          setActionNotice({ type: "success", text: successText });
          if (editingUserId === user.id) {
            setEditingUserId(null);
            setEditPassword("");
          }
        },
        onError: (err) => {
          setActionNotice({
            type: "error",
            text: err instanceof Error ? err.message : "Update failed.",
          });
        },
        onSettled: () => setBusyUserId(null),
      }
    );
  }

  function openEditPanel(user: AdminUserRecord) {
    if (editingUserId === user.id) {
      setEditingUserId(null);
      setEditPassword("");
      return;
    }
    setEditingUserId(user.id);
    setEditFullName(user.full_name);
    setEditPassword("");
    setConfirmDeleteId(null);
  }

  function handleSaveInlineEdit(user: AdminUserRecord) {
    const patch: { full_name?: string; password?: string } = {};
    if (editFullName.trim() !== user.full_name) {
      patch.full_name = editFullName.trim();
    }
    if (editPassword.trim()) {
      patch.password = editPassword.trim();
    }
    if (Object.keys(patch).length === 0) {
      setEditingUserId(null);
      return;
    }
    handleQuickUpdate(
      user,
      patch,
      patch.password
        ? `Updated account details & password for ${user.email}.`
        : `Updated name for ${user.email}.`
    );
  }

  function handleDeleteUser(user: AdminUserRecord) {
    setActionNotice(null);
    setBusyUserId(user.id);
    remove.mutate(user.id, {
      onSuccess: () => {
        setActionNotice({
          type: "success",
          text: `Permanently removed account ${user.email}.`,
        });
        setConfirmDeleteId(null);
      },
      onError: (err) => {
        setActionNotice({
          type: "error",
          text: err instanceof Error ? err.message : "Could not delete account.",
        });
      },
      onSettled: () => setBusyUserId(null),
    });
  }

  return (
    <AdminShell
      title="User Accounts & Access"
      subtitle="Create staff or customer accounts directly, monitor email verification status, assign roles & manage access"
    >
      {/* Summary KPIs */}
      {!error && (
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Total Accounts",
              value: stats.total,
              icon: Users,
              accent: "text-[#0B3B2E]",
            },
            {
              label: "Email Verified",
              value: stats.verified,
              icon: CheckCircle2,
              accent: "text-[#0B3B2E]",
            },
            {
              label: "Unverified Emails",
              value: stats.unverified,
              icon: Clock,
              accent: stats.unverified > 0 ? "text-amber-700" : "text-[#14231C]/70",
            },
            {
              label: "Authorised Staff",
              value: stats.staffCount,
              icon: ShieldCheck,
              accent: "text-[#0B3B2E]",
            },
          ].map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.label}
                className="rounded-2xl border border-[#C9D6CE] bg-white p-5 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#14231C]/75">
                    {kpi.label}
                  </span>
                  <Icon className="h-5 w-5 text-[#0B3B2E]" />
                </div>
                <p
                  className={cn(
                    "mt-3 font-sans text-3xl font-bold tabular-nums",
                    kpi.accent
                  )}
                >
                  {isLoading ? "—" : kpi.value}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {error ? (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6 text-sm text-amber-900">
          <p className="font-bold">Administrator Access Required</p>
          <p className="mt-1">{error.message}</p>
          <p className="mt-2 text-xs text-amber-800">
            Only accounts with the <strong>Administrator</strong> role can view,
            create, or modify user accounts.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Create New User Account Form */}
          <form
            onSubmit={handleCreateUser}
            className="h-fit space-y-4 rounded-2xl border border-[#C9D6CE] bg-white p-6 lg:col-span-4"
          >
            <div>
              <h2 className="font-sans text-lg font-bold text-[#0B3B2E]">
                Create User Account
              </h2>
              <p className="mt-1 text-xs text-[#14231C]/70">
                Create a ready-to-use login directly from the admin panel without
                opening Supabase.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#14231C]">
                Full Name
              </label>
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Nimal Perera"
                className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C] outline-none focus:border-[#0B3B2E]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#14231C]">
                Email Address *
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="staff@elsewheretravels.lk"
                className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C] outline-none focus:border-[#0B3B2E]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold text-[#14231C]">
                  Password *
                </label>
                <div className="flex items-center gap-2">
                  {password && (
                    <button
                      type="button"
                      onClick={handleCopyPassword}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0B3B2E] hover:underline"
                    >
                      {copiedPassword ? (
                        <>
                          <Check className="h-3 w-3 text-[#0B3B2E]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleGeneratePassword}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0B3B2E] hover:underline"
                  >
                    <RefreshCw className="h-3 w-3" />
                    Generate
                  </button>
                </div>
              </div>
              <div className="relative mt-1">
                <input
                  required
                  minLength={12}
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 12 chars (letters & numbers)"
                  className="w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] py-2 pl-3 pr-9 text-xs font-mono text-[#14231C] outline-none focus:border-[#0B3B2E]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#14231C]/65 hover:text-[#0B3B2E]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              <p className="mt-1 text-[11px] text-[#14231C]/70">
                Must be at least 12 characters with both letters and numbers.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#14231C]">
                Account Role *
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C] outline-none focus:border-[#0B3B2E]"
              >
                {ROLE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-[11px] text-[#14231C]/70">{selectedRoleHint}</p>
            </div>

            <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] p-3">
              <input
                type="checkbox"
                checked={autoVerifyEmail}
                onChange={(e) => setAutoVerifyEmail(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-[#C9D6CE] accent-[#0B3B2E]"
              />
              <span className="text-xs">
                <span className="block font-semibold text-[#0B3B2E]">
                  Automatically verify email
                </span>
                <span className="mt-0.5 block text-[11px] text-[#14231C]/70">
                  {autoVerifyEmail
                    ? "Account is immediately marked Verified and ready to sign in right away."
                    : "Account will be created as Unverified until you click Verify Email."}
                </span>
              </span>
            </label>

            {formNotice && (
              <p
                className={cn(
                  "rounded-xl px-3.5 py-2.5 text-xs font-medium",
                  formNotice.type === "success"
                    ? "border border-[#C9D6CE] bg-[#DCE6DF]/65 text-[#0B3B2E]"
                    : "border border-red-200 bg-red-50 text-red-700"
                )}
              >
                {formNotice.text}
              </p>
            )}

            <button
              type="submit"
              disabled={create.isPending}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B3B2E] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#125442] disabled:opacity-60"
            >
              <UserPlus className="h-4 w-4 text-[#E3B85C]" />
              {create.isPending ? "Creating Account..." : "Create User Account"}
            </button>
          </form>

          {/* All User Accounts Directory */}
          <div className="space-y-4 lg:col-span-8">
            {/* Filters */}
            <div className="grid gap-3 rounded-2xl border border-[#C9D6CE] bg-white p-4 sm:grid-cols-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#14231C]/60" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name or email..."
                  className="w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] py-2 pl-9 pr-3 text-xs text-[#14231C] outline-none focus:border-[#0B3B2E]"
                />
              </div>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C] outline-none focus:border-[#0B3B2E]"
              >
                <option value="all">All Roles</option>
                {ROLE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <select
                value={verifiedFilter}
                onChange={(e) => setVerifiedFilter(e.target.value)}
                className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C] outline-none focus:border-[#0B3B2E]"
              >
                <option value="all">All Email Statuses</option>
                <option value="verified">Email Verified</option>
                <option value="unverified">Email Unverified</option>
              </select>
            </div>

            {actionNotice && (
              <div
                className={cn(
                  "rounded-xl px-4 py-3 text-xs font-medium",
                  actionNotice.type === "success"
                    ? "border border-[#C9D6CE] bg-[#DCE6DF]/65 text-[#0B3B2E]"
                    : "border border-red-200 bg-red-50 text-red-700"
                )}
              >
                {actionNotice.text}
              </div>
            )}

            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="h-28 animate-pulse rounded-2xl bg-[#DCE6DF]/55"
                  />
                ))}
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="rounded-2xl border border-[#C9D6CE] bg-white p-10 text-center text-sm text-[#14231C]/70">
                No user accounts match the current filters.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredUsers.map((user) => {
                  const isBusy = busyUserId === user.id;
                  const isEditing = editingUserId === user.id;
                  const isConfirmingDelete = confirmDeleteId === user.id;

                  return (
                    <div
                      key={user.id}
                      className={cn(
                        "rounded-2xl border bg-white p-5 transition-colors",
                        user.is_suspended
                          ? "border-red-200 bg-red-50/20"
                          : "border-[#C9D6CE]"
                      )}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-sans text-lg font-bold text-[#0B3B2E]">
                              {user.full_name || user.email.split("@")[0]}
                            </h3>
                            {user.is_current_user && (
                              <span className="rounded-full bg-[#0B3B2E] px-2.5 py-0.5 text-[11px] font-semibold text-[#E3B85C]">
                                You
                              </span>
                            )}
                            {user.email_verified ? (
                              <span
                                title={
                                  user.email_confirmed_at
                                    ? `Verified on ${formatShortDate(user.email_confirmed_at)}`
                                    : "Email verified"
                                }
                                className="inline-flex items-center gap-1 rounded-full bg-[#DCE6DF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0B3B2E]"
                              >
                                <CheckCircle2 className="h-3 w-3" />
                                Email Verified
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200">
                                <Clock className="h-3 w-3" />
                                Email Unverified
                              </span>
                            )}
                            {user.is_suspended && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-[11px] font-semibold text-red-800">
                                <Ban className="h-3 w-3" />
                                Suspended
                              </span>
                            )}
                          </div>

                          <p className="mt-1 text-xs font-medium text-[#14231C]">
                            {user.email}
                          </p>
                          <p className="mt-1 text-[11px] text-[#14231C]/70">
                            Created {formatShortDate(user.created_at)} · Last
                            sign in: {formatShortDate(user.last_sign_in_at)}
                            {user.email_confirmed_at
                              ? ` · Verified ${formatShortDate(user.email_confirmed_at)}`
                              : ""}
                          </p>
                        </div>

                        {/* Inline Role Control */}
                        <div className="flex items-center gap-2">
                          <select
                            aria-label={`Role for ${user.email}`}
                            disabled={isBusy || user.is_current_user}
                            value={user.role}
                            onChange={(e) => {
                              const nextRole = e.target.value as UserRole;
                              handleQuickUpdate(
                                user,
                                { role: nextRole },
                                `Updated ${user.email} role to "${nextRole}".`
                              );
                            }}
                            className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-1.5 text-xs font-semibold text-[#0B3B2E] outline-none focus:border-[#0B3B2E] disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {ROLE_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Quick Action Toolbar */}
                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#DCE6DF] pt-3">
                        {!user.email_verified && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              handleQuickUpdate(
                                user,
                                { email_confirm: true },
                                `Verified email address for ${user.email}.`
                              )
                            }
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#0B3B2E] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#125442] disabled:opacity-60"
                          >
                            <MailCheck className="h-3.5 w-3.5 text-[#E3B85C]" />
                            Verify Email Now
                          </button>
                        )}

                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => openEditPanel(user)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-1.5 text-xs font-semibold text-[#0B3B2E] transition-colors hover:border-[#0B3B2E] disabled:opacity-60"
                        >
                          <KeyRound className="h-3.5 w-3.5 text-[#0B3B2E]" />
                          {isEditing ? "Close Edit" : "Edit Name / Reset Password"}
                        </button>

                        {!user.is_current_user && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              handleQuickUpdate(
                                user,
                                { is_suspended: !user.is_suspended },
                                user.is_suspended
                                  ? `Reactivated account ${user.email}.`
                                  : `Suspended account ${user.email}.`
                              )
                            }
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors disabled:opacity-60",
                              user.is_suspended
                                ? "border-[#C9D6CE] bg-[#DCE6DF] text-[#0B3B2E] hover:bg-[#c8d8ce]"
                                : "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100"
                            )}
                          >
                            {user.is_suspended ? (
                              <>
                                <UserCheck className="h-3.5 w-3.5" />
                                Reactivate
                              </>
                            ) : (
                              <>
                                <Ban className="h-3.5 w-3.5" />
                                Suspend
                              </>
                            )}
                          </button>
                        )}

                        {!user.is_current_user && !isConfirmingDelete && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => {
                              setConfirmDeleteId(user.id);
                              setEditingUserId(null);
                            }}
                            className="ml-auto inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-[#14231C]/70 transition-colors hover:bg-red-50 hover:text-red-700 disabled:opacity-60"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
                          </button>
                        )}

                        {isConfirmingDelete && (
                          <div className="ml-auto flex items-center gap-2">
                            <span className="text-xs font-semibold text-red-700">
                              Delete permanently?
                            </span>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleDeleteUser(user)}
                              className="rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                            >
                              {isBusy ? "Deleting..." : "Confirm Delete"}
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded-full border border-[#C9D6CE] px-3 py-1 text-xs font-semibold text-[#14231C]/75 hover:bg-[#F7F5E9]"
                            >
                              Cancel
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Inline Edit Name / Reset Password Drawer */}
                      {isEditing && (
                        <div className="mt-4 grid gap-3 rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] p-4 sm:grid-cols-2">
                          <div>
                            <label className="block text-[11px] font-semibold text-[#14231C]">
                              Full Name
                            </label>
                            <input
                              value={editFullName}
                              onChange={(e) => setEditFullName(e.target.value)}
                              placeholder="Staff display name"
                              className="mt-1 w-full rounded-lg border border-[#C9D6CE] bg-white px-3 py-1.5 text-xs text-[#14231C] outline-none focus:border-[#0B3B2E]"
                            />
                          </div>
                          <div>
                            <div className="flex items-center justify-between">
                              <label className="block text-[11px] font-semibold text-[#14231C]">
                                New Password (optional)
                              </label>
                              <button
                                type="button"
                                onClick={() =>
                                  setEditPassword(generateStrongPassword(14))
                                }
                                className="text-[11px] font-semibold text-[#0B3B2E] hover:underline"
                              >
                                Generate
                              </button>
                            </div>
                            <input
                              type="text"
                              value={editPassword}
                              onChange={(e) => setEditPassword(e.target.value)}
                              placeholder="Leave blank to keep existing"
                              className="mt-1 w-full rounded-lg border border-[#C9D6CE] bg-white px-3 py-1.5 font-mono text-xs text-[#14231C] outline-none focus:border-[#0B3B2E]"
                            />
                          </div>
                          <div className="flex items-center gap-2 sm:col-span-2">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleSaveInlineEdit(user)}
                              className="rounded-full bg-[#0B3B2E] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#125442] disabled:opacity-60"
                            >
                              {isBusy ? "Saving..." : "Save Changes"}
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => {
                                setEditingUserId(null);
                                setEditPassword("");
                              }}
                              className="rounded-full border border-[#C9D6CE] bg-white px-4 py-1.5 text-xs font-semibold text-[#14231C]/75 hover:bg-[#F7F5E9]"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </AdminShell>
  );
}
