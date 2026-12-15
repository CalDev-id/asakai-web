import type { Metadata } from "next";
import { AdminNewArticleClient } from "@media/components/admin-new-article-client";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Tulis Artikel", robots: { index: false, follow: false } };

export default function NewMediaArticlePage() {
  return <AdminNewArticleClient />;
}
