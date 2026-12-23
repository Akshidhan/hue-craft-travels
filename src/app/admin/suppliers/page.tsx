"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  useAdminMeQuery,
  useAdminSuppliersQuery,
  useSupplierMutations,
} from "@/hooks/admin/use-admin";

export default function AdminSuppliersPage() {
  const { data: me } = useAdminMeQuery();
  const isAdmin = me?.role === "admin";

  const { data: suppliers = [], isLoading, error } = useAdminSuppliersQuery();
  const { create, remove } = useSupplierMutations();

  const [name, setName] = useState("");
  const [category, setCategory] = useState<
    "vehicle" | "hotel" | "tour_operator" | "airline" | "experience"
  >("vehicle");
  const [contactPerson, setContactPerson] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    create.mutate(
      {
        name,
        category,
        contact_person: contactPerson,
        email,
        phone,
        location,
        notes,
      },
      {
        onSuccess: () => {
          setName("");
          setContactPerson("");
          setEmail("");
          setPhone("");
          setLocation("");
          setNotes("");
        },
      }
    );
  }

  return (
    <AdminShell
      title="Supplier Directory"
      subtitle="Manage partner vehicle providers, hotels, tour operators, airlines & experience hosts"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Add Supplier Form (Administrators only) */}
        {isAdmin && (
          <form
            onSubmit={handleAdd}
            className="h-fit space-y-3 rounded-2xl border border-[#C9D6CE] bg-white p-6 lg:col-span-4"
          >
          <h2 className="font-sans text-lg font-bold text-[#0B3B2E]">
            Add Partner Supplier
          </h2>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Supplier / Company Name *"
            className="w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
          />
          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as typeof category)
            }
            className="w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
          >
            <option value="vehicle">Vehicle Provider</option>
            <option value="hotel">Hotel / Villa Partner</option>
            <option value="tour_operator">Tour Operator / DMC</option>
            <option value="airline">Airline / Consolidator</option>
            <option value="experience">Community Experience Host</option>
          </select>
          <input
            value={contactPerson}
            onChange={(e) => setContactPerson(e.target.value)}
            placeholder="Contact Person"
            className="w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
          />
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone / WhatsApp"
            className="w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
          />
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location (e.g., Colombo, Ella)"
            className="w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
          />
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Contract notes or fleet terms..."
            className="w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
          />
          <button
            type="submit"
            disabled={create.isPending}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#0B3B2E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#125442]"
          >
            <Plus className="h-4 w-4 text-[#E3B85C]" />
            {create.isPending ? "Saving..." : "Add Supplier"}
          </button>
        </form>
        )}

        {/* Supplier List */}
        <div
          className={
            isAdmin ? "space-y-3 lg:col-span-8" : "space-y-3 lg:col-span-12"
          }
        >
          <h2 className="sr-only">Partner Suppliers Directory</h2>
          {!isAdmin && me && (
            <div className="rounded-xl border border-[#C9D6CE] bg-white px-4 py-2.5 text-xs text-[#14231C]/75">
              Viewing partner suppliers in read-only mode. Only Administrators
              can add or remove suppliers.
            </div>
          )}
          {error ? (
            <div className="rounded-2xl bg-amber-50 p-5 text-sm text-amber-900">
              {error.message}
            </div>
          ) : isLoading ? (
            <p className="text-sm text-[#14231C]/70">Loading suppliers...</p>
          ) : (
            suppliers.map((s) => (
              <div
                key={s.id}
                className="flex items-start justify-between gap-4 rounded-2xl border border-[#C9D6CE] bg-white p-5"
              >
                <div>
                  <span className="rounded-full bg-[#DCE6DF] px-2.5 py-0.5 text-xs font-semibold capitalize text-[#0B3B2E]">
                    {s.category.replace("_", " ")}
                  </span>
                  <h3 className="mt-1.5 font-sans text-lg font-bold text-[#0B3B2E]">
                    {s.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#14231C]/70">
                    {s.contact_person ? `${s.contact_person} · ` : ""}
                    {s.phone || "—"} · {s.email || "—"}
                    {s.location ? ` · ${s.location}` : ""}
                  </p>
                  {s.notes && (
                    <p className="mt-2 text-xs text-[#14231C]/80">{s.notes}</p>
                  )}
                </div>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => remove.mutate(s.id)}
                    aria-label="Delete supplier"
                    className="rounded-lg p-2 text-[#14231C]/65 transition-colors hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </AdminShell>
  );
}
