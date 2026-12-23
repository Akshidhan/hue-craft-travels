import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Staff Admin Portal",
    template: "%s | Hue Craft Admin",
  },
  description: "Authorised staff CRM and CMS portal for Hue Craft Travels & Tourism.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
