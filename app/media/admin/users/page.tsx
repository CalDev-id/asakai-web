import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminUserManager } from "@media/components/admin-user-manager";
import { getMediaAdminData, requireMediaAdmin } from "@media/lib/server-api";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Manajemen Pengguna", robots: { index: false, follow: false } };

type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: "ADMIN";
  disabledAt: string | null;
  createdAt: string;
};

export default async function MediaAdminUsersPage() {
  const current = await requireMediaAdmin();
  if (current.role !== "SUPER_ADMIN") notFound();
  const data = await getMediaAdminData<{ users: AdminUser[] }>("users");
  return (
    <>
      <div className="admin-topline"><span className="admin-breadcrumb">Workspace / Pengguna</span><span className="admin-status">Super Admin</span></div>
      <h1 className="admin-title">Manajemen Admin</h1>
      <p className="admin-intro">Buat dan kelola akun Admin yang dapat mengelola artikel, kategori, dan media. Tidak ada registrasi publik atau akun Customer.</p>
      <AdminUserManager users={data.users} />
    </>
  );
}
