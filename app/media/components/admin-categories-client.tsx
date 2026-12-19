"use client";

import { CategoryManager } from "@media/components/category-manager";
import { useAdminData } from "@media/lib/admin-data";
import { AdminPageDataError, AdminPageDataLoading } from "@media/components/admin-data-loading";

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

export function AdminCategoriesClient() {
  const { data, loading, error } = useAdminData<{ categories: CategoryItem[] }>("categories");
  if (!data) return loading
    ? <AdminPageDataLoading message="Memuat kategori..." />
    : <AdminPageDataError title="Kategori belum dapat dimuat" message={error?.message ?? "Coba muat ulang halaman."} />;

  return (
    <>
      <div className="admin-topline"><span className="admin-breadcrumb">Workspace / Kategori</span></div>
      <h1 className="admin-title">Kategori</h1>
      <p className="admin-intro">Kelola nama dan deskripsi kategori dalam dua bahasa.</p>
      <CategoryManager categories={data.categories} />
    </>
  );
}
