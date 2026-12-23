"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, MessageCircle, Plus } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  useAdminEnquiryDetailQuery,
  useAdminMeQuery,
  useEnquiryActionMutation,
  useUpdateEnquiryMutation,
} from "@/hooks/admin/use-admin";
import { buildWhatsAppUrl, formatCurrency } from "@/lib/utils";

export default function AdminEnquiryDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const { data: me } = useAdminMeQuery();
  const isAdmin = me?.role === "admin";

  const { data, isLoading, error } = useAdminEnquiryDetailQuery(id);
  const updateMutation = useUpdateEnquiryMutation(id);
  const actionMutation = useEnquiryActionMutation(id);

  // Quotation form state
  const [quoteAmount, setQuoteAmount] = useState("");
  const [quoteCurrency, setQuoteCurrency] = useState<"USD" | "LKR">("USD");
  const [quoteSummary, setQuoteSummary] = useState("");
  const [quoteValidUntil, setQuoteValidUntil] = useState("");

  // Communication log state
  const [logChannel, setLogChannel] = useState("whatsapp");
  const [logSummary, setLogSummary] = useState("");

  // Payment record state
  const [payAmount, setPayAmount] = useState("");
  const [payCurrency, setPayCurrency] = useState<"USD" | "LKR">("USD");
  const [payMethod, setPayMethod] = useState("bank_transfer");
  const [payRef, setPayRef] = useState("");
  const [newPaymentStatus, setNewPaymentStatus] = useState("deposit_paid");

  function handleAddQuote(e: React.FormEvent) {
    e.preventDefault();
    actionMutation.mutate(
      {
        action: "add_quotation",
        amount: Number(quoteAmount),
        currency: quoteCurrency,
        summary: quoteSummary,
        valid_until: quoteValidUntil || null,
      },
      {
        onSuccess: () => {
          setQuoteAmount("");
          setQuoteSummary("");
        },
      }
    );
  }

  function handleAddLog(e: React.FormEvent) {
    e.preventDefault();
    actionMutation.mutate(
      {
        action: "add_communication",
        channel: logChannel,
        summary: logSummary,
      },
      { onSuccess: () => setLogSummary("") }
    );
  }

  function handleAddPayment(e: React.FormEvent) {
    e.preventDefault();
    actionMutation.mutate(
      {
        action: "add_payment",
        amount: Number(payAmount),
        currency: payCurrency,
        method: payMethod,
        reference_no: payRef,
        status: "confirmed",
        new_payment_status: newPaymentStatus,
      },
      {
        onSuccess: () => {
          setPayAmount("");
          setPayRef("");
        },
      }
    );
  }

  return (
    <AdminShell
      title={data ? `Booking ${data.enquiry.booking_ref}` : "Enquiry Workspace"}
      subtitle="Manage status, quotations, customer communications & payment records"
    >
      <Link
        href="/admin/enquiries"
        className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B3B2E] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Enquiries
      </Link>

      {isLoading ? (
        <p className="text-sm text-[#14231C]/70">Loading booking workspace...</p>
      ) : error || !data ? (
        <div className="rounded-2xl bg-red-50 p-5 text-sm text-red-700">
          {error?.message || "Enquiry not found."}
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left 7 cols */}
          <div className="space-y-6 lg:col-span-7">
            {/* Status & Customer Summary */}
            <div className="rounded-2xl border border-[#C9D6CE] bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-[#DCE6DF] px-3 py-1 text-xs font-semibold capitalize text-[#0B3B2E]">
                    {data.enquiry.enquiry_type.replace("_", " ")}
                  </span>
                  <h2 className="mt-2 font-sans text-2xl font-bold text-[#0B3B2E]">
                    {data.enquiry.customers?.full_name}
                  </h2>
                  <p className="text-xs text-[#14231C]/70">
                    {data.enquiry.customers?.email} ·{" "}
                    {data.enquiry.customers?.phone}
                  </p>
                </div>

                {data.enquiry.customers?.phone && (
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${data.enquiry.customers.full_name}, following up from elsewhere Travels & Tours regarding your booking ref ${data.enquiry.booking_ref}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0B3B2E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#125442]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#E3B85C]" />
                    WhatsApp Customer
                  </a>
                )}
              </div>

              <div className="mt-5 grid gap-3 border-t border-[#DCE6DF] pt-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#14231C]/75">
                    Booking Status
                  </label>
                  <select
                    value={data.enquiry.status}
                    onChange={(e) =>
                      updateMutation.mutate({ status: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs font-semibold text-[#0B3B2E]"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="quoted">Quoted</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14231C]/75">
                    Payment Status
                  </label>
                  <select
                    disabled={!isAdmin}
                    value={data.enquiry.payment_status}
                    onChange={(e) =>
                      updateMutation.mutate({ payment_status: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs font-semibold text-[#0B3B2E] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    <option value="unpaid">Unpaid</option>
                    <option value="deposit_paid">Deposit Paid</option>
                    <option value="paid">Paid in Full</option>
                    <option value="refunded">Refunded</option>
                  </select>
                  {!isAdmin && (
                    <p className="mt-1 text-[11px] text-[#14231C]/70">
                      Updated by Administrators only.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Structured Request Payload */}
            <div className="rounded-2xl border border-[#C9D6CE] bg-white p-6">
              <h3 className="font-sans text-lg font-bold text-[#0B3B2E]">
                Enquiry Details Submitted
              </h3>
              <pre className="mt-3 overflow-x-auto rounded-xl bg-[#F7F5E9] p-4 text-xs text-[#14231C]">
                {JSON.stringify(data.enquiry.details, null, 2)}
              </pre>
            </div>

            {/* Communication Records */}
            <div className="rounded-2xl border border-[#C9D6CE] bg-white p-6">
              <h3 className="font-sans text-lg font-bold text-[#0B3B2E]">
                Customer Communication Records
              </h3>
              <form onSubmit={handleAddLog} className="mt-4 flex flex-col gap-2 sm:flex-row">
                <select
                  value={logChannel}
                  onChange={(e) => setLogChannel(e.target.value)}
                  className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
                >
                  <option value="whatsapp">WhatsApp</option>
                  <option value="email">Email</option>
                  <option value="phone">Phone Call</option>
                  <option value="internal_note">Internal Note</option>
                </select>
                <input
                  required
                  value={logSummary}
                  onChange={(e) => setLogSummary(e.target.value)}
                  placeholder="Log summary (e.g., Sent draft itinerary via WhatsApp)..."
                  className="flex-1 rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C] outline-none focus:border-[#0B3B2E]"
                />
                <button
                  type="submit"
                  disabled={actionMutation.isPending}
                  className="inline-flex items-center justify-center gap-1 rounded-full bg-[#0B3B2E] px-4 py-2 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" /> Add
                </button>
              </form>

              <ul className="mt-5 space-y-2.5">
                {data.communicationLogs.length === 0 ? (
                  <li className="text-xs text-[#14231C]/70">No communication logged yet.</li>
                ) : (
                  data.communicationLogs.map((log) => (
                    <li
                      key={log.id}
                      className="rounded-xl border border-[#DCE6DF] bg-[#F7F5E9]/75 p-3.5 text-xs"
                    >
                      <div className="flex items-center justify-between text-[11px] text-[#14231C]/70">
                        <span className="font-semibold capitalize text-[#0B3B2E]">
                          {log.channel.replace("_", " ")}
                        </span>
                        <span>{new Date(log.created_at).toLocaleString()}</span>
                      </div>
                      <p className="mt-1 text-[#14231C]">{log.summary}</p>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>

          {/* Right 5 cols: Quotations & Payment Records */}
          <div className="space-y-6 lg:col-span-5">
            {/* Quotation Manager */}
            <div className="rounded-2xl border border-[#C9D6CE] bg-white p-6">
              <h3 className="font-sans text-lg font-bold text-[#0B3B2E]">
                Quotation Management
              </h3>
              <form onSubmit={handleAddQuote} className="mt-4 space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    required
                    type="number"
                    step="0.01"
                    value={quoteAmount}
                    onChange={(e) => setQuoteAmount(e.target.value)}
                    placeholder="Amount *"
                    className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
                  />
                  <select
                    value={quoteCurrency}
                    onChange={(e) =>
                      setQuoteCurrency(e.target.value as "USD" | "LKR")
                    }
                    className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
                  >
                    <option value="USD">USD</option>
                    <option value="LKR">LKR</option>
                  </select>
                </div>
                <input
                  type="date"
                  value={quoteValidUntil}
                  onChange={(e) => setQuoteValidUntil(e.target.value)}
                  className="w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
                />
                <textarea
                  required
                  rows={2}
                  value={quoteSummary}
                  onChange={(e) => setQuoteSummary(e.target.value)}
                  placeholder="Quotation summary (hotels, vehicle, flights included)..."
                  className="w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
                />
                <button
                  type="submit"
                  disabled={actionMutation.isPending}
                  className="w-full rounded-full bg-[#0B3B2E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#125442]"
                >
                  Generate &amp; Log Quotation
                </button>
              </form>

              <div className="mt-5 space-y-2.5">
                {data.quotations.map((q) => (
                  <div
                    key={q.id}
                    className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] p-3.5 text-xs"
                  >
                    <div className="flex items-center justify-between font-bold text-[#0B3B2E]">
                      <span className="font-mono">{q.quote_number}</span>
                      <span>{formatCurrency(q.amount, q.currency)}</span>
                    </div>
                    <p className="mt-1 text-[#14231C]/75">{q.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Records */}
            <div className="rounded-2xl border border-[#C9D6CE] bg-white p-6">
              <h3 className="font-sans text-lg font-bold text-[#0B3B2E]">
                Payment Status Records
              </h3>
              {isAdmin ? (
                <form onSubmit={handleAddPayment} className="mt-4 space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      required
                      type="number"
                      step="0.01"
                      value={payAmount}
                      onChange={(e) => setPayAmount(e.target.value)}
                      placeholder="Amount Received *"
                      className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
                    />
                    <select
                      value={payCurrency}
                      onChange={(e) =>
                        setPayCurrency(e.target.value as "USD" | "LKR")
                      }
                      className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
                    >
                      <option value="USD">USD</option>
                      <option value="LKR">LKR</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={payMethod}
                      onChange={(e) => setPayMethod(e.target.value)}
                      className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
                    >
                      <option value="bank_transfer">Bank Transfer</option>
                      <option value="card">Card</option>
                      <option value="cash">Cash</option>
                      <option value="gateway">Online Gateway</option>
                    </select>
                    <select
                      value={newPaymentStatus}
                      onChange={(e) => setNewPaymentStatus(e.target.value)}
                      className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
                    >
                      <option value="deposit_paid">Mark Deposit Paid</option>
                      <option value="paid">Mark Paid in Full</option>
                      <option value="refunded">Mark Refunded</option>
                    </select>
                  </div>
                  <input
                    value={payRef}
                    onChange={(e) => setPayRef(e.target.value)}
                    placeholder="Receipt / Bank Reference No."
                    className="w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
                  />
                  <button
                    type="submit"
                    disabled={actionMutation.isPending}
                    className="w-full rounded-full bg-[#C6923C] px-4 py-2 text-xs font-semibold text-[#14231C] hover:bg-[#d19f49]"
                  >
                    Record Payment
                  </button>
                </form>
              ) : (
                <p className="mt-2 text-xs text-[#14231C]/70">
                  Payment history is view-only. Only Administrators can record
                  or update payments.
                </p>
              )}

              <div className="mt-5 space-y-2">
                {data.payments.length === 0 ? (
                  <p className="text-xs text-[#14231C]/70">
                    No payments recorded yet.
                  </p>
                ) : (
                  data.payments.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between rounded-xl border border-[#DCE6DF] bg-[#F7F5E9] p-3 text-xs"
                    >
                      <div>
                        <p className="font-bold text-[#0B3B2E]">
                          {formatCurrency(p.amount, p.currency)}
                        </p>
                        <p className="text-[11px] capitalize text-[#14231C]/70">
                          {p.method.replace("_", " ")}{" "}
                          {p.reference_no ? `· ${p.reference_no}` : ""}
                        </p>
                      </div>
                      <span className="rounded-full bg-[#DCE6DF] px-2.5 py-0.5 text-[11px] font-semibold capitalize text-[#0B3B2E]">
                        {p.status}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
