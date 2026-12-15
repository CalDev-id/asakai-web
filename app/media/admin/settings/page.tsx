import type { Metadata } from "next";
import { AdminSettingsClient } from "@media/components/admin-settings-client";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Pengaturan Akun", robots: { index: false, follow: false } };

export default function MediaAdminSettingsPage() {
  return <AdminSettingsClient />;
}
