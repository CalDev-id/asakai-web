import type { Metadata } from "next";
import { FolderOpen } from "lucide-react";
import { CategoryManager } from "@media/components/category-manager";
import { getMediaAdminData } from "@media/lib/server-api";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Kategori", robots: { index: false, follow: false } };

type CategoryItem = {
  id: string;
  key: string;
  number: string;
  idName: string;
  idDescription: string;
  enName: string;
  enDescription: string;
  articleCount: number;
};

export default async function MediaAdminCategoriesPage() {
  const data = await getMediaAdminData<{ categories: CategoryItem[] }>("categories");
  return (
    <>
      <div className="admin-topline"><span className="admin-breadcrumb">Workspace / Kategori</span></div>
      <h1 className="admin-title">Kategori</h1>
      <p className="admin-intro">Atur nama dan deskripsi kategori dalam Bahasa Indonesia dan English. Key internal tetap agar URL dan relasi artikel tidak berubah.</p>
      <div className="admin-category-note"><FolderOpen size={16} /><span>V1 mengelola lima kategori utama. Penambahan atau penghapusan kategori belum diaktifkan agar struktur URL dan kategori artikel tetap konsisten.</span></div>
      <CategoryManager categories={data.categories} />
    </>
  );
}
