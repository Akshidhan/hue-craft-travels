export const queryKeys = {
  tours: {
    all: ["tours"] as const,
    list: (filters?: {
      tourType?: string;
      destination?: string;
      category?: string;
      featured?: boolean;
    }) => ["tours", "list", filters ?? {}] as const,
    detail: (slug: string) => ["tours", "detail", slug] as const,
  },
  visas: {
    all: ["visas"] as const,
    list: (filters?: { region?: string; search?: string }) =>
      ["visas", "list", filters ?? {}] as const,
    detail: (slug: string) => ["visas", "detail", slug] as const,
  },
  vehicles: {
    all: ["vehicles"] as const,
    list: (filters?: { category?: string }) =>
      ["vehicles", "list", filters ?? {}] as const,
  },
  experiences: {
    all: ["experiences"] as const,
    list: (filters?: { category?: string; featured?: boolean }) =>
      ["experiences", "list", filters ?? {}] as const,
  },
  testimonials: {
    all: ["testimonials"] as const,
    approved: () => ["testimonials", "approved"] as const,
  },
  faqs: {
    all: ["faqs"] as const,
    list: (category?: string) => ["faqs", "list", category ?? "all"] as const,
  },
  featuredDestinations: {
    all: ["featured-destinations"] as const,
    list: () => ["featured-destinations", "list"] as const,
  },
  admin: {
    me: ["admin", "me"] as const,
    stats: ["admin", "stats"] as const,
    enquiries: (filters?: {
      type?: string;
      status?: string;
      paymentStatus?: string;
      search?: string;
    }) => ["admin", "enquiries", filters ?? {}] as const,
    enquiryDetail: (id: string | number) =>
      ["admin", "enquiries", "detail", String(id)] as const,
    customers: (search?: string) =>
      ["admin", "customers", search ?? ""] as const,
    suppliers: (category?: string) =>
      ["admin", "suppliers", category ?? "all"] as const,
    users: (filters?: { search?: string; role?: string; verified?: string }) =>
      ["admin", "users", filters ?? {}] as const,
    content: (section: string) => ["admin", "content", section] as const,
  },
} as const;
