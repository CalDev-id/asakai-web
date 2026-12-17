import type { ReactNode } from "react";
import type { Metadata } from "next";
import { AdminSidebar } from "@media/components/admin-sidebar";
import { requireMediaAdmin } from "@media/lib/server-api";
import "@media/admin-theme.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Workspace",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: null },
};

export default async function MediaAdminLayout({ children }: { children: ReactNode }) {
  const user = await requireMediaAdmin();
  return (
    <div className="admin-shell">
      <AdminSidebar isSuperAdmin={user.role === "SUPER_ADMIN"} />
      <main className="admin-main">{children}</main>
    </div>
  );
}
