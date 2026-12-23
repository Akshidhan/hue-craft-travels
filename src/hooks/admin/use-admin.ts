"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import type {
  AdminUserRecord,
  CommunicationLogRecord,
  CustomerRecord,
  EnquiryRecord,
  PaymentRecord,
  QuotationRecord,
  SupplierRecord,
  UserRole,
} from "@/types/domain";

async function adminFetch<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error || `Request failed (${res.status})`);
  }
  return data as T;
}

export interface AdminMeResponse {
  id: string;
  email: string;
  full_name: string;
  role: "admin" | "staff" | "ticketing" | "visa_agent";
  scopedEnquiryType: "flight" | "visa" | null;
}

export function useAdminMeQuery() {
  return useQuery({
    queryKey: queryKeys.admin.me,
    queryFn: () => adminFetch<AdminMeResponse>("/api/admin/me"),
    staleTime: 5 * 60 * 1000,
  });
}

export interface AdminStatsResponse {
  role: "admin" | "staff" | "ticketing" | "visa_agent";
  scopedEnquiryType: "flight" | "visa" | null;
  totalEnquiries: number;
  newEnquiries: number;
  quotedEnquiries: number;
  confirmedBookings: number;
  customersCount: number | null;
  suppliersCount: number | null;
  toursCount: number | null;
  pendingTestimonials: number | null;
  byStatus: Record<string, number>;
  byType: Record<string, number>;
  recentEnquiries: Array<{
    id: number;
    booking_ref: string;
    enquiry_type: string;
    status: string;
    payment_status: string;
    created_at: string;
    customers: { full_name: string; email: string } | null;
  }>;
}

export function useAdminStatsQuery() {
  return useQuery({
    queryKey: queryKeys.admin.stats,
    queryFn: () => adminFetch<AdminStatsResponse>("/api/admin/stats"),
  });
}

export function useAdminEnquiriesQuery(filters?: {
  type?: string;
  status?: string;
  paymentStatus?: string;
  search?: string;
}) {
  const params = new URLSearchParams();
  if (filters?.type && filters.type !== "all") params.set("type", filters.type);
  if (filters?.status && filters.status !== "all") params.set("status", filters.status);
  if (filters?.paymentStatus && filters.paymentStatus !== "all") {
    params.set("paymentStatus", filters.paymentStatus);
  }
  if (filters?.search?.trim()) params.set("search", filters.search.trim());
  const qs = params.toString();

  return useQuery({
    queryKey: queryKeys.admin.enquiries(filters),
    queryFn: () =>
      adminFetch<EnquiryRecord[]>(`/api/admin/enquiries${qs ? `?${qs}` : ""}`),
  });
}

export interface AdminEnquiryDetailResponse {
  enquiry: EnquiryRecord;
  quotations: QuotationRecord[];
  communicationLogs: Array<
    CommunicationLogRecord & {
      profiles?: { full_name: string; email: string } | null;
    }
  >;
  payments: PaymentRecord[];
}

export function useAdminEnquiryDetailQuery(id: string) {
  return useQuery({
    queryKey: queryKeys.admin.enquiryDetail(id),
    queryFn: () =>
      adminFetch<AdminEnquiryDetailResponse>(`/api/admin/enquiries/${id}`),
    enabled: Boolean(id),
  });
}

export function useUpdateEnquiryMutation(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (patch: { status?: string; payment_status?: string }) =>
      adminFetch(`/api/admin/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.admin.enquiryDetail(id) });
      qc.invalidateQueries({ queryKey: ["admin", "enquiries"] });
      qc.invalidateQueries({ queryKey: queryKeys.admin.stats });
    },
  });
}

export function useEnquiryActionMutation(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Record<string, unknown>) =>
      adminFetch(`/api/admin/enquiries/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.admin.enquiryDetail(id) });
      qc.invalidateQueries({ queryKey: ["admin", "enquiries"] });
      qc.invalidateQueries({ queryKey: queryKeys.admin.stats });
    },
  });
}

export type CustomerWithHistory = CustomerRecord & {
  enquiries: Array<{
    id: number;
    booking_ref: string;
    enquiry_type: string;
    status: string;
    payment_status: string;
    created_at: string;
  }>;
};

export function useAdminCustomersQuery(search?: string) {
  const qs = search?.trim() ? `?search=${encodeURIComponent(search.trim())}` : "";
  return useQuery({
    queryKey: queryKeys.admin.customers(search),
    queryFn: () => adminFetch<CustomerWithHistory[]>(`/api/admin/customers${qs}`),
  });
}

export function useAdminSuppliersQuery() {
  return useQuery({
    queryKey: queryKeys.admin.suppliers(),
    queryFn: () => adminFetch<SupplierRecord[]>("/api/admin/suppliers"),
  });
}

export function useSupplierMutations() {
  const qc = useQueryClient();
  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ["admin", "suppliers"] });
    qc.invalidateQueries({ queryKey: queryKeys.admin.stats });
  };

  const create = useMutation({
    mutationFn: (payload: Partial<SupplierRecord>) =>
      adminFetch<SupplierRecord>("/api/admin/suppliers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }),
    onSuccess: invalidate,
  });

  const remove = useMutation({
    mutationFn: (id: number) =>
      adminFetch(`/api/admin/suppliers?id=${id}`, { method: "DELETE" }),
    onSuccess: invalidate,
  });

  return { create, remove };
}

export function useAdminContentQuery<T = Record<string, unknown>>(table: string) {
  return useQuery({
    queryKey: queryKeys.admin.content(table),
    queryFn: () => adminFetch<T[]>(`/api/admin/content?table=${table}`),
  });
}

export function useAdminContentMutations(table: string) {
  const qc = useQueryClient();
  const invalidate = () => {
    qc.invalidateQueries({ queryKey: queryKeys.admin.content(table) });
    qc.invalidateQueries({ queryKey: queryKeys.admin.stats });
    qc.invalidateQueries({ queryKey: queryKeys.tours.all });
    qc.invalidateQueries({ queryKey: queryKeys.vehicles.all });
    qc.invalidateQueries({ queryKey: queryKeys.testimonials.all });
    qc.invalidateQueries({ queryKey: queryKeys.faqs.all });
    qc.invalidateQueries({ queryKey: queryKeys.visas.all });
    qc.invalidateQueries({ queryKey: queryKeys.featuredDestinations.all });
  };

  const create = useMutation({
    mutationFn: (record: Record<string, unknown>) =>
      adminFetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ table, record }),
      }),
    onSuccess: invalidate,
  });

  const update = useMutation({
    mutationFn: ({ id, patch }: { id: number; patch: Record<string, unknown> }) =>
      adminFetch("/api/admin/content", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ table, id, patch }),
      }),
    onSuccess: invalidate,
  });

  const remove = useMutation({
    mutationFn: (id: number) =>
      adminFetch(`/api/admin/content?table=${table}&id=${id}`, {
        method: "DELETE",
      }),
    onSuccess: invalidate,
  });

  return { create, update, remove };
}

export function useAdminUsersQuery(filters?: {
  search?: string;
  role?: string;
  verified?: string;
}) {
  const params = new URLSearchParams();
  if (filters?.search?.trim()) params.set("search", filters.search.trim());
  if (filters?.role && filters.role !== "all") params.set("role", filters.role);
  if (filters?.verified && filters.verified !== "all") {
    params.set("verified", filters.verified);
  }
  const qs = params.toString();

  return useQuery({
    queryKey: queryKeys.admin.users(filters),
    queryFn: () =>
      adminFetch<AdminUserRecord[]>(`/api/admin/users${qs ? `?${qs}` : ""}`),
  });
}

export function useAdminUserMutations() {
  const qc = useQueryClient();
  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ["admin", "users"] });
  };

  const create = useMutation({
    mutationFn: (payload: {
      email: string;
      full_name: string;
      password: string;
      role: UserRole;
      email_confirm: boolean;
    }) =>
      adminFetch<AdminUserRecord>("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }),
    onSuccess: invalidate,
  });

  const update = useMutation({
    mutationFn: (payload: {
      id: string;
      full_name?: string;
      role?: UserRole;
      email_confirm?: boolean;
      password?: string;
      is_suspended?: boolean;
    }) =>
      adminFetch<AdminUserRecord>("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }),
    onSuccess: invalidate,
  });

  const remove = useMutation({
    mutationFn: (id: string) =>
      adminFetch<{ ok: boolean }>(`/api/admin/users?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      }),
    onSuccess: invalidate,
  });

  return { create, update, remove };
}
