import type { Metadata } from "next";
import { AdminDashboardClient } from "@media/components/admin-dashboard-client";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Ringkasan Admin", robots: { index: false, follow: false } };

export default function MediaAdminDashboard() {
  return <AdminDashboardClient />;
}
