"use client";

import { ArticleEditorForm } from "@media/components/article-editor-form";
import { useAdminData } from "@media/lib/admin-data";
import { AdminPageDataError, AdminPageDataLoading } from "@media/components/admin-data-loading";

export function AdminNewArticleClient() {
  const { data, loading, error } = useAdminData<{ categories: { key: string; idName: string; enName: string }[] }>("categories");
  if (!data) return loading
    ? <AdminPageDataLoading message="Menyiapkan editor artikel..." />
    : <AdminPageDataError title="Editor belum dapat disiapkan" message={error?.message ?? "Kategori artikel tidak dapat dimuat."} />;
  return <ArticleEditorForm categories={data.categories} />;
}
