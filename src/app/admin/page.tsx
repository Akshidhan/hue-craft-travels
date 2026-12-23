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
        { label: "New enquiries", value: data.newEnquiries, icon: Inbox },
        { label: "Quoted bookings", value: data.quotedEnquiries, icon: FileText },
        {
          label: "Confirmed bookings",
          value: data.confirmedBookings,
          icon: CheckCircle2,
        },
        isManager
          ? {
              label: "Registered customers",
              value: data.customersCount ?? 0,
              icon: Users,
            }
          : {
              label:
                data.scopedEnquiryType === "visa"
                  ? "Total visa enquiries"
                  : "Total flight enquiries",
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
          : "Live enquiries, bookings, quotations, suppliers & catalog status for elsewhere Travels & Tours"
      }
    >
      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-28 animate-pulse rounded-2xl bg-[#DCE6DF]" />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6 text-sm text-amber-900">
          <p className="font-bold">Staff Access Check</p>
          <p className="mt-1">{error.message}</p>
        </div>
      ) : data ? (
        <div className="space-y-8">
          {/* KPI Cards — Figtree Bold numbers */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {kpiCards.map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div
                  key={kpi.label}
                  className="rounded-2xl border border-[#C9D6CE] bg-white p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-medium text-[#14231C]/75">
                      {kpi.label}
                    </span>
                    <Icon className="h-5 w-5 text-[#0B3B2E]" />
                  </div>
                  <p className="tabular-nums mt-3 font-sans text-[36px] font-bold leading-none text-[#0B3B2E]">
                    {kpi.value}
                  </p>
                </div>
              );
            })}
          </div>

          {isManager ? (
            <div className="grid gap-4 sm:grid-cols-3">
              <Link
                href="/admin/suppliers"
                className="flex items-center justify-between rounded-2xl border border-[#C9D6CE] bg-white p-5 transition-colors hover:border-[#0B3B2E]"
              >
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-[#0B3B2E]" />
                  <div>
                    <p className="text-[13px] text-[#14231C]/75">Active suppliers</p>
                    <p className="tabular-nums text-[20px] font-bold text-[#0B3B2E]">
                      {data.suppliersCount ?? 0}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#0B3B2E]" />
              </Link>
              <Link
                href="/admin/content"
                className="flex items-center justify-between rounded-2xl border border-[#C9D6CE] bg-white p-5 transition-colors hover:border-[#0B3B2E]"
              >
                <div className="flex items-center gap-3">
                  <MessageSquareHeart className="h-5 w-5 text-[#0B3B2E]" />
                  <div>
                    <p className="text-[13px] text-[#14231C]/75">Pending feedback</p>
                    <p className="tabular-nums text-[20px] font-bold text-[#0B3B2E]">
                      {data.pendingTestimonials ?? 0}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#0B3B2E]" />
              </Link>
              <Link
                href="/admin/enquiries"
                className="flex items-center justify-between rounded-2xl bg-[#0B3B2E] p-5 text-[#F7F5E9] transition-colors hover:bg-[#0e4a3a]"
              >
                <div>
                  <p className="text-[13px] text-[#E3B85C]">Total enquiries logged</p>
                  <p className="tabular-nums text-[20px] font-bold">{data.totalEnquiries}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#E3B85C]" />
              </Link>
            </div>
          ) : (
            <Link
              href="/admin/enquiries"
              className="flex items-center justify-between rounded-2xl bg-[#0B3B2E] p-5 text-[#F7F5E9] transition-colors hover:bg-[#0e4a3a]"
            >
              <div>
                <p className="text-[13px] text-[#E3B85C]">
                  {data.scopedEnquiryType === "visa"
                    ? "Open visa enquiries inbox"
                    : "Open flight enquiries inbox"}
                </p>
                <p className="tabular-nums text-[20px] font-bold">
                  {data.totalEnquiries} enquiries logged
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-[#E3B85C]" />
            </Link>
          )}

          {/* Recent Enquiries Table */}
          <div className="overflow-hidden rounded-2xl border border-[#C9D6CE] bg-white">
            <div className="flex items-center justify-between border-b border-[#DCE6DF] px-6 py-4">
              <h2 className="font-sans text-[20px] font-bold text-[#0B3B2E]">
                Recent enquiries &amp; bookings
              </h2>
              <Link
                href="/admin/enquiries"
                className="text-[14px] font-semibold text-[#0B3B2E] hover:underline"
              >
                Open full inbox →
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[13px]">
                <thead className="bg-[#F7F5E9] text-[#14231C]/75">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Booking Ref</th>
                    <th className="px-5 py-3 font-semibold">Customer</th>
                    <th className="px-5 py-3 font-semibold">Service Type</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 font-semibold">Payment</th>
                    <th className="px-5 py-3 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE6DF]">
                  {data.recentEnquiries.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-5 py-8 text-center text-[#14231C]/70">
                        No enquiries yet. Submit any public enquiry form to see live bookings here.
                      </td>
                    </tr>
                  ) : (
                    data.recentEnquiries.map((e) => (
                      <tr key={e.id} className="hover:bg-[#F7F5E9]/70">
                        <td className="px-5 py-3.5 font-mono font-bold text-[#0B3B2E]">
                          {e.booking_ref}
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="font-semibold text-[#14231C]">
                            {e.customers?.full_name || "—"}
                          </div>
                          <div className="text-[#14231C]/70">{e.customers?.email}</div>
                        </td>
                        <td className="px-5 py-3.5 capitalize">
                          {e.enquiry_type.replace("_", " ")}
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="rounded-full bg-[#DCE6DF] px-2.5 py-0.5 font-semibold capitalize text-[#0B3B2E]">
                            {e.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 capitalize text-[#14231C]/75">
                          {e.payment_status.replace("_", " ")}
                        </td>
                        <td className="px-5 py-3.5">
                          <Link
                            href={`/admin/enquiries/${e.id}`}
                            className="font-semibold text-[#0B3B2E] hover:underline"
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
