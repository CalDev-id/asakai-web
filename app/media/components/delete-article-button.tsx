 "use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Trash2 } from "lucide-react";

export function DeleteArticleButton({ id }: { id: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  function handleDelete() {
    if (!window.confirm("Hapus artikel ini? Artikel akan dipindahkan ke status terhapus dan tidak tampil di situs publik.")) return;
    setError("");
    startTransition(async () => {
      try {
        const response = await fetch("/media/api/admin/articles/" + encodeURIComponent(id), { method: "DELETE" });
        const result = await response.json() as { error?: string };
        if (!response.ok) {
          setError(result.error ?? "Artikel gagal dihapus.");
          return;
        }
        router.replace("/media/admin/articles");
        router.refresh();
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
