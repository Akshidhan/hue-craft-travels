"use client";

import Link from "next/link";
import { useState } from "react";
import { Search } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  useAdminEnquiriesQuery,
  useAdminMeQuery,
} from "@/hooks/admin/use-admin";

export default function AdminEnquiriesPage() {
  const { data: me } = useAdminMeQuery();
  const scopedType = me?.scopedEnquiryType ?? null;

  const [type, setType] = useState("all");
  const [status, setStatus] = useState("all");
  const [paymentStatus, setPaymentStatus] = useState("all");
  const [search, setSearch] = useState("");

  const { data: enquiries = [], isLoading, error } = useAdminEnquiriesQuery({
    type: scopedType ?? type,
    status,
    paymentStatus,
    search,
  });

  return (
    <AdminShell
      title={
        scopedType === "visa"
          ? "Visa Enquiries & Bookings"
          : scopedType === "flight"
            ? "Flight Enquiries & Bookings"
            : "Enquiries & Bookings"
      }
      subtitle={
        scopedType === "visa"
          ? "Visa assistance enquiries, document checklists, quotations & client logs"
          : scopedType === "flight"
            ? "International & multi-city flight ticketing requests, quotes & client logs"
            : "Unified inbox across Visa, Flight, International, Sri Lanka Inbound, Domestic, Vehicle, Hotel & Custom Trip requests"
      }
    >
      {/* Filters */}
      <div className="mb-6 grid gap-3 rounded-2xl border border-sage-border bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/60" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search EW-2026-... or customer"
            className="w-full rounded-xl border border-sage-border bg-cream py-2 pl-9 pr-3 text-xs text-ink outline-none focus:border-forest"
          />
        </div>
        {scopedType ? (
          <div className="flex items-center rounded-xl border border-sage-border bg-sage/80 px-3 py-2 text-xs font-semibold text-forest">
            {scopedType === "visa"
              ? "Department: Visa Assistance Only"
              : "Department: Flight Booking Only"}
          </div>
        ) : (
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-xl border border-sage-border bg-cream px-3 py-2 text-xs text-ink"
          >
            <option value="all">All Enquiry Types</option>
            <option value="custom_trip">Custom Trip</option>
            <option value="visa">Visa Assistance</option>
            <option value="flight">Flight Booking</option>
            <option value="tour_international">International Tour</option>
            <option value="tour_inbound">Sri Lanka Inbound</option>
            <option value="tour_domestic">Domestic Tour</option>
            <option value="vehicle">Vehicle Rental</option>
            <option value="hotel">Hotel &amp; Accommodation</option>
            <option value="experience">Travel Experience</option>
            <option value="general">General / Contact</option>
          </select>
        )}
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-xl border border-sage-border bg-cream px-3 py-2 text-xs text-ink"
        >
          <option value="all">All Statuses</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="quoted">Quoted</option>
          <option value="confirmed">Confirmed</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <select
          value={paymentStatus}
          onChange={(e) => setPaymentStatus(e.target.value)}
          className="rounded-xl border border-sage-border bg-cream px-3 py-2 text-xs text-ink"
        >
          <option value="all">All Payment Statuses</option>
          <option value="unpaid">Unpaid</option>
          <option value="deposit_paid">Deposit Paid</option>
          <option value="paid">Paid in Full</option>
          <option value="refunded">Refunded</option>
        </select>
      </div>

      {error ? (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm text-amber-900">
          {error.message}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-sage-border bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-sage/55 font-semibold text-forest">
                <tr>
                  <th className="px-5 py-3">Booking Ref</th>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Type</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Payment</th>
                  <th className="px-5 py-3">Submitted</th>
                  <th className="px-5 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sage">
                {isLoading ? (
                  <tr>
                    <td colSpan={7} className="px-5 py-8 text-center text-ink/70">
                      Loading enquiries...
                    </td>
                  </tr>
                ) : enquiries.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-5 py-10 text-center text-ink/70">
                      No enquiries match these filters.
                    </td>
                  </tr>
                ) : (
                  enquiries.map((e) => (
                    <tr key={e.id} className="hover:bg-cream/70">
                      <td className="px-5 py-3.5 font-mono font-bold text-forest">
                        {e.booking_ref}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="font-semibold text-ink">
                          {e.customers?.full_name}
                        </div>
                        <div className="text-ink/70">
                          {e.customers?.email} · {e.customers?.phone}
                        </div>
                      </td>
                      <td className="px-5 py-3.5 capitalize text-ink">
                        {e.enquiry_type.replace("_", " ")}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="rounded-full bg-sage px-2.5 py-0.5 font-semibold capitalize text-forest">
                          {e.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 capitalize text-ink">
                        {e.payment_status.replace("_", " ")}
                      </td>
                      <td className="px-5 py-3.5 text-ink/70">
                        {new Date(e.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-5 py-3.5">
                        <Link
                          href={`/admin/enquiries/${e.id}`}
                          className="rounded-full bg-forest px-3 py-1 font-semibold text-white transition-colors hover:bg-forest-mid"
                        >
                          Open
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
