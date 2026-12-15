import type { Metadata } from "next";
import { AdminEditArticleClient } from "@media/components/admin-edit-article-client";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Edit Artikel", robots: { index: false, follow: false } };

export default async function EditMediaArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <AdminEditArticleClient id={id} />;
}
