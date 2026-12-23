"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileText,
  Inbox,
  MessageSquareHeart,
  Users,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminStatsQuery } from "@/hooks/admin/use-admin";

export default function AdminDashboardPage() {
  const { data, isLoading, error } = useAdminStatsQuery();

  const scopeLabel =
    data?.scopedEnquiryType === "visa"
      ? "Visa Desk"
      : data?.scopedEnquiryType === "flight"
        ? "Flight Ticketing Desk"
        : null;

  const isManager =
    !data || data.role === "admin" || data.role === "staff";

  const kpiCards = data
    ? [
        { label: "New Enquiries", value: data.newEnquiries, icon: Inbox },
        { label: "Quoted Bookings", value: data.quotedEnquiries, icon: FileText },
        {
          label: "Confirmed Bookings",
          value: data.confirmedBookings,
          icon: CheckCircle2,
        },
        isManager
          ? {
              label: "Registered Customers",
              value: data.customersCount ?? 0,
              icon: Users,
            }
          : {
              label:
                data.scopedEnquiryType === "visa"
                  ? "Total Visa Enquiries"
                  : "Total Flight Enquiries",
              value: data.totalEnquiries,
              icon: Inbox,
            },
      ]
    : [];

  return (
    <AdminShell
      title={scopeLabel ? `${scopeLabel} Overview` : "Operations Overview"}
      subtitle={
        scopeLabel
          ? `Live ${data?.scopedEnquiryType} enquiries, quotations & bookings assigned to your desk`
          : "Live enquiries, bookings, quotations, suppliers & catalog status on hue-craft"
      }
    >
      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-28 animate-pulse rounded-2xl bg-[#E3D9C8]/40" />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6 text-sm text-amber-900">
          <p className="font-bold">Staff Access Check</p>
          <p className="mt-1">{error.message}</p>
        </div>
      ) : data ? (
        <div className="space-y-8">
          {/* KPI Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {kpiCards.map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div
                  key={kpi.label}
                  className="rounded-2xl border border-[#E3D9C8] bg-white p-5 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#4E5D57]">
                      {kpi.label}
                    </span>
                    <Icon className="h-5 w-5 text-[#C6973F]" />
                  </div>
                  <p className="mt-3 font-display text-4xl font-semibold text-[#0B3B2E]">
                    {kpi.value}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Secondary Quick Stats (Managers see Suppliers & Pending Feedback) */}
          {isManager ? (
            <div className="grid gap-4 sm:grid-cols-3">
              <Link
                href="/admin/suppliers"
                className="flex items-center justify-between rounded-2xl border border-[#E3D9C8] bg-white p-5 transition-colors hover:border-[#C6973F]"
              >
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-[#0B3B2E]" />
                  <div>
                    <p className="text-xs text-[#4E5D57]">Active Suppliers</p>
                    <p className="text-xl font-bold text-[#0B3B2E]">
                      {data.suppliersCount ?? 0}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#C6973F]" />
              </Link>
              <Link
                href="/admin/content"
                className="flex items-center justify-between rounded-2xl border border-[#E3D9C8] bg-white p-5 transition-colors hover:border-[#C6973F]"
              >
                <div className="flex items-center gap-3">
                  <MessageSquareHeart className="h-5 w-5 text-[#0B3B2E]" />
                  <div>
                    <p className="text-xs text-[#4E5D57]">Pending Feedback</p>
                    <p className="text-xl font-bold text-[#0B3B2E]">
                      {data.pendingTestimonials ?? 0}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#C6973F]" />
              </Link>
              <Link
                href="/admin/enquiries"
                className="flex items-center justify-between rounded-2xl bg-[#0B3B2E] p-5 text-white transition-colors hover:bg-[#125442]"
              >
                <div>
                  <p className="text-xs text-[#E0B764]">Total Enquiries Logged</p>
                  <p className="text-xl font-bold">{data.totalEnquiries}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#E0B764]" />
              </Link>
            </div>
          ) : (
            <Link
              href="/admin/enquiries"
              className="flex items-center justify-between rounded-2xl bg-[#0B3B2E] p-5 text-white transition-colors hover:bg-[#125442]"
            >
              <div>
                <p className="text-xs text-[#E0B764]">
                  {data.scopedEnquiryType === "visa"
                    ? "Open Visa Enquiries Inbox"
                    : "Open Flight Enquiries Inbox"}
                </p>
                <p className="text-xl font-bold">
                  {data.totalEnquiries} Enquiries Logged
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-[#E0B764]" />
            </Link>
          )}

          {/* Recent Enquiries Table */}
          <div className="overflow-hidden rounded-2xl border border-[#E3D9C8] bg-white">
            <div className="flex items-center justify-between border-b border-[#F1EAE0] px-6 py-4">
              <h2 className="font-display text-2xl font-semibold text-[#0B3B2E]">
                Recent Enquiries &amp; Bookings
              </h2>
              <Link
                href="/admin/enquiries"
                className="text-xs font-semibold text-[#0B3B2E] hover:underline"
              >
                Open Full Inbox →
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF7F2] text-[#4E5D57] uppercase">
                  <tr>
                    <th className="px-5 py-3">Booking Ref</th>
                    <th className="px-5 py-3">Customer</th>
                    <th className="px-5 py-3">Service Type</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Payment</th>
                    <th className="px-5 py-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1EAE0]">
                  {data.recentEnquiries.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-5 py-8 text-center text-[#4E5D57]">
                        No enquiries yet. Submit any public enquiry form to see live bookings here.
                      </td>
                    </tr>
                  ) : (
                    data.recentEnquiries.map((e) => (
                      <tr key={e.id} className="hover:bg-[#FAF7F2]/60">
                        <td className="px-5 py-3.5 font-mono font-bold text-[#0B3B2E]">
                          {e.booking_ref}
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="font-semibold text-[#17211E]">
                            {e.customers?.full_name || "—"}
                          </div>
                          <div className="text-[#4E5D57]">{e.customers?.email}</div>
                        </td>
                        <td className="px-5 py-3.5 capitalize">
                          {e.enquiry_type.replace("_", " ")}
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="rounded-full bg-[#E6F0EC] px-2.5 py-0.5 font-semibold capitalize text-[#0B3B2E]">
                            {e.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 capitalize text-[#4E5D57]">
                          {e.payment_status.replace("_", " ")}
                        </td>
                        <td className="px-5 py-3.5">
                          <Link
                            href={`/admin/enquiries/${e.id}`}
                            className="font-semibold text-[#0B3B2E] hover:text-[#C6973F]"
                          >
                            Manage →
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : null}
    </AdminShell>
  );
}
