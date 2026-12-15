import type { Metadata } from "next";
import { AdminArticlesClient } from "@media/components/admin-articles-client";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Artikel", robots: { index: false, follow: false } };

export default function MediaAdminArticlesPage() {
  return <AdminArticlesClient />;
}
