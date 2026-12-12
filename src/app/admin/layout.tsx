import Navbar from "@/layouts/admin-pannel/Navbar";
import Sidebar from "@/layouts/admin-pannel/Sidebar";
import { Metadata } from "next";
import type { ReactNode } from "react";
export const metadata: Metadata = {
  title: {
    default: "Admin Panel | Clicon",
    template: "%s | Admin Panel",
  },
  description: "Admin Panel for Clicon",
};
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <Navbar />
      <div className="flex flex-col md:flex-row">
        <Sidebar />
        <main className="min-w-0 flex-1 px-4">{children}</main>
      </div>
    </div>
  );
}
