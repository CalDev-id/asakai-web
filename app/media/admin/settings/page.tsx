import type { Metadata } from "next";
import { KeyRound } from "lucide-react";
import { ChangePasswordForm } from "@media/components/change-password-form";
import { requireMediaAdmin } from "@media/lib/server-api";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Pengaturan Akun", robots: { index: false, follow: false } };

export default async function MediaAdminSettingsPage() {
  const user = await requireMediaAdmin();
  return (
    <>
      <div className="admin-topline">
        <span className="admin-breadcrumb">Workspace / Pengaturan</span>
        <span className="admin-status">{user.role === "SUPER_ADMIN" ? "Super Admin" : "Admin"}</span>
      </div>
      <h1 className="admin-title">Pengaturan akun</h1>
      <p className="admin-intro">Kelola keamanan akun administrator Asakai Media.</p>
      <section className="admin-panel admin-account-summary">
        <span className="admin-account-avatar">{user.name.slice(0, 1).toUpperCase()}</span>
        <div>
          <strong>{user.name}</strong>
          <span>{user.email}</span>
          <small><KeyRound size={12} /> {user.role === "SUPER_ADMIN" ? "Super Administrator" : "Administrator"}</small>
        </div>
      </section>
      <ChangePasswordForm />
    </>
  );
}
