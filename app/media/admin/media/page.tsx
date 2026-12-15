import type { Metadata } from "next";
import { AdminMediaClient } from "@media/components/admin-media-client";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Media Library", robots: { index: false, follow: false } };

export default function MediaAdminLibraryPage() {
  return <AdminMediaClient />;
}
