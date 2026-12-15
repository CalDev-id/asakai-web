import type { Metadata } from "next";
import { AdminCategoriesClient } from "@media/components/admin-categories-client";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Kategori", robots: { index: false, follow: false } };

export default function MediaAdminCategoriesPage() {
  return <AdminCategoriesClient />;
}
