"use client";

import { AdminUserManager } from "@media/components/admin-user-manager";
import { useAdminData } from "@media/lib/admin-data";
import { AdminPageDataError, AdminPageDataLoading } from "@media/components/admin-data-loading";

type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: "ADMIN";
  disabledAt: string | null;
  createdAt: string;
};

export function AdminUsersClient() {
  const { data, loading, error } = useAdminData<{ users: AdminUser[] }>("users");
  if (!data) {
    if (loading) return <AdminPageDataLoading message="Memuat pengguna..." />;
    if (error?.status === 403) {
      return <AdminPageDataError title="Akses tidak tersedia" message="Halaman ini hanya dapat dibuka oleh Super Admin." />;
    }
    return <AdminPageDataError title="Daftar pengguna belum dapat dimuat" message={error?.message ?? "Coba muat ulang halaman."} />;
  }

  return (
    <>
      <div className="admin-topline"><span className="admin-breadcrumb">Workspace / Pengguna</span><span className="admin-status">Super Admin</span></div>
      <h1 className="admin-title">Manajemen Admin</h1>
      <p className="admin-intro">Buat dan kelola akun Admin yang dapat mengelola artikel, kategori, dan media. Tidak ada registrasi publik atau akun Customer.</p>
      <AdminUserManager users={data.users} />
    </>
  );
}
