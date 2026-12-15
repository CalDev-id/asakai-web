import type { Metadata } from "next";
import { AdminUsersClient } from "@media/components/admin-users-client";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Manajemen Pengguna", robots: { index: false, follow: false } };

export default function MediaAdminUsersPage() {
  return <AdminUsersClient />;
}
