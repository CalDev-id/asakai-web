import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleEditorForm } from "@media/components/article-editor-form";
import { DeleteArticleButton } from "@media/components/delete-article-button";
import { getMediaAdminData } from "@media/lib/server-api";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Edit Artikel", robots: { index: false, follow: false } };

type EditData = {
  initial: {
    id: string;
    categoryKey: string;
    isFeatured: boolean;
    featuredImageId?: string | null;
    featuredImage?: { url: string; originalName: string } | null;
    translations: Record<string, unknown>;
  };
  categories: { key: string; idName: string; enName: string }[];
};

export default async function EditMediaArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let data: EditData;
  try {
    data = await getMediaAdminData<EditData>("articles/" + encodeURIComponent(id));
  } catch {
    notFound();
  }

  return (
    <>
      <div className="admin-edit-delete"><DeleteArticleButton id={data.initial.id} /></div>
      <ArticleEditorForm categories={data.categories} initial={data.initial as never} />
    </>
  );
}
