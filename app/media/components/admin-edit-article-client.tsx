"use client";

import MediaLink from "@media/components/media-link";
import { ArticleEditorForm } from "@media/components/article-editor-form";
import { DeleteArticleButton } from "@media/components/delete-article-button";
import { useAdminData } from "@media/lib/admin-data";
import { AdminPageDataError, AdminPageDataLoading } from "@media/components/admin-data-loading";

type EditData = {
  initial: {
    id: string;
    categoryKey: string;
    isFeatured: boolean;
    isNews: boolean;
    featuredImageId?: string | null;
    featuredImage?: { url: string; originalName: string } | null;
    translations: Record<string, unknown>;
  };
  categories: { key: string; idName: string; enName: string }[];
};

export function AdminEditArticleClient({ id }: { id: string }) {
  const { data, loading, error } = useAdminData<EditData>("articles/" + id);
  if (!data) {
    if (loading) return <AdminPageDataLoading message="Memuat artikel..." />;
    if (error?.status === 404) {
      return (
        <div className="admin-media-empty">
          <strong>Artikel tidak ditemukan</strong>
          <span>Artikel mungkin sudah dihapus atau alamatnya tidak valid.</span>
          <MediaLink className="admin-button admin-button-primary" href="/admin/articles">Kembali ke artikel</MediaLink>
        </div>
      );
    }
    return <AdminPageDataError title="Artikel belum dapat dimuat" message={error?.message ?? "Coba muat ulang halaman."} />;
  }

  return (
    <>
      <div className="admin-edit-delete"><DeleteArticleButton id={data.initial.id} /></div>
      <ArticleEditorForm categories={data.categories} initial={data.initial as never} />
    </>
  );
}
