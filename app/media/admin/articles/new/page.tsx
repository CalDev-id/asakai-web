import type { Metadata } from "next";
import { ArticleEditorForm } from "@media/components/article-editor-form";
import { getMediaAdminData } from "@media/lib/server-api";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Tulis Artikel", robots: { index: false, follow: false } };

export default async function NewMediaArticlePage() {
  const data = await getMediaAdminData<{ categories: { key: string; idName: string; enName: string }[] }>("categories");
  return <ArticleEditorForm categories={data.categories} />;
}
