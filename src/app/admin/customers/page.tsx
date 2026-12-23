"use client";

import Link from "next/link";
import { useState } from "react";
import { Search } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminCustomersQuery } from "@/hooks/admin/use-admin";

export default function AdminCustomersPage() {
  const [search, setSearch] = useState("");
  const { data: customers = [], isLoading, error } = useAdminCustomersQuery(search);

  return (
    <AdminShell
      title="Customers & Booking History"
      subtitle="Unified customer records automatically linked across all enquiries and bookings"
    >
      <div className="mb-6 max-w-md">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#14231C]/60" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer by name, email or phone..."
            className="w-full rounded-xl border border-[#C9D6CE] bg-white py-2.5 pl-10 pr-4 text-xs text-[#14231C] outline-none focus:border-[#0B3B2E]"
          />
        </div>
      </div>

      {error ? (
        <div className="rounded-2xl bg-amber-50 p-5 text-sm text-amber-900">
          {error.message}
        </div>
      ) : isLoading ? (
        <p className="text-sm text-[#14231C]/70">Loading customer directory...</p>
      ) : (
        <div className="space-y-4">
          {customers.length === 0 ? (
            <div className="rounded-2xl border border-[#C9D6CE] bg-white p-10 text-center text-sm text-[#14231C]/70">
              No customer records yet. Customer profiles are created automatically when enquiries are submitted.
            </div>
          ) : (
            customers.map((c) => (
              <div
                key={c.id}
                className="rounded-2xl border border-[#C9D6CE] bg-white p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="font-sans text-xl font-bold text-[#0B3B2E]">
                      {c.full_name}
                    </h2>
                    <p className="text-xs text-[#14231C]/70">
                      {c.email} · {c.phone || "No phone"}
                      {c.nationality ? ` · ${c.nationality}` : ""}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#DCE6DF] px-3 py-1 text-xs font-semibold text-[#0B3B2E]">
                    {c.enquiries?.length || 0} Booking(s)
                  </span>
                </div>

                {c.enquiries && c.enquiries.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-[#DCE6DF] pt-4">
                    {c.enquiries.map((e) => (
                      <Link
                        key={e.id}
                        href={`/admin/enquiries/${e.id}`}
                        className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-1.5 text-xs text-[#14231C] transition-colors hover:border-[#0B3B2E]"
                      >
                        <strong className="font-mono text-[#0B3B2E]">
                          {e.booking_ref}
                        </strong>{" "}
                        · {e.enquiry_type.replace("_", " ")} ({e.status})
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </AdminShell>
  );
}
