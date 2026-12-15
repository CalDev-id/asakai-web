"use client";

import { KeyRound } from "lucide-react";
import { ChangePasswordForm } from "@media/components/change-password-form";
import { useAdminData } from "@media/lib/admin-data";
import { AdminPageDataError, AdminPageDataLoading } from "@media/components/admin-data-loading";

type AdminProfile = { name: string; email: string; role: "SUPER_ADMIN" | "ADMIN" };

export function AdminSettingsClient() {
  const { data, loading, error } = useAdminData<{ user: AdminProfile }>("me");
  if (!data) return loading
    ? <AdminPageDataLoading message="Memuat pengaturan akun..." />
    : <AdminPageDataError title="Pengaturan akun belum dapat dimuat" message={error?.message ?? "Coba muat ulang halaman."} />;

  const user = data.user;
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
