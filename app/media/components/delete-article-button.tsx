 "use client";

import { useState, useTransition } from "react";
import { LoaderCircle, Trash2 } from "lucide-react";
import { invalidateAdminData } from "@media/lib/admin-data";
import { invalidatePublicMediaCache } from "@media/lib/public-cache";

export function DeleteArticleButton({ id }: { id: string }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  function handleDelete() {
    if (!window.confirm("Hapus artikel ini secara permanen? Artikel dan seluruh terjemahannya akan dihapus. Gambar di Media Library tetap tersimpan.")) return;
    setError("");
    startTransition(async () => {
      try {
        const response = await fetch("/media/api/admin/articles/" + encodeURIComponent(id), { method: "DELETE" });
        const result = await response.json() as { error?: string };
        if (!response.ok) {
          setError(result.error ?? "Artikel gagal dihapus.");
          return;
        }
        invalidateAdminData("dashboard", "articles", "articles/" + id);
        await invalidatePublicMediaCache();
        // Reload the list after a destructive change so a prefetched stale
        // article table cannot reappear from the client router cache.
        window.location.replace("/media/admin/articles/");
      } catch (cause) {
        console.error("[ARTICLE_DELETE]", cause);
        setError("Artikel gagal dihapus. Coba muat ulang halaman dan ulangi.");
      }
    });
  }

  return (
    <div className="admin-delete-wrap">
      <button className="admin-button admin-button-danger" type="button" onClick={handleDelete} disabled={pending}>
        {pending ? <LoaderCircle size={14} className="admin-login-spinner" /> : <Trash2 size={14} />}
        {pending ? "Menghapus..." : "Hapus artikel"}
      </button>
      {error ? <span className="admin-form-error">{error}</span> : null}
    </div>
  );
}
