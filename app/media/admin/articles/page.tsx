import type { Metadata } from "next";
import { FileText, ExternalLink, Plus } from "lucide-react";
import MediaLink from "@media/components/media-link";
import { getMediaAdminData } from "@media/lib/server-api";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Artikel", robots: { index: false, follow: false } };

type ArticleRow = {
  id: string;
  categoryName: string;
  idTitle: string;
  idSlug: string;
  idStatus: string | null;
  enStatus: string | null;
  updatedAt: string;
};

export default async function MediaAdminArticlesPage() {
  const data = await getMediaAdminData<{ articles: ArticleRow[] }>("articles");
  return (
    <>
      <div className="admin-topline">
        <span className="admin-breadcrumb">Workspace / Artikel</span>
        <MediaLink className="admin-button admin-button-primary" href="/admin/articles/new" prefetch={true}><Plus size={15} /> Tulis artikel</MediaLink>
      </div>
      <h1 className="admin-title">Artikel</h1>
      <p className="admin-intro">Semua artikel di sini sudah terbit. Buat artikel baru untuk langsung menayangkannya.</p>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>Artikel</th><th>Kategori</th><th>Indonesia</th><th>English</th><th>Diperbarui</th><th></th></tr></thead>
          <tbody>
            {data.articles.map((article) => (
              <tr key={article.id}>
                <td>
                  <MediaLink className="admin-table-title" href={"/admin/articles/" + article.id}>{article.idTitle}</MediaLink>
                  <span className="admin-table-subtitle">{article.idSlug}</span>
                </td>
                <td>{article.categoryName}</td>
                <td><span className="admin-status-pill published">{article.idStatus === "PUBLISHED" ? "Terbit" : "—"}</span></td>
                <td><span className="admin-status-pill published">{article.enStatus === "PUBLISHED" ? "Terbit" : "—"}</span></td>
                <td>{new Date(article.updatedAt).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })}</td>
                <td><MediaLink className="admin-icon-link" href={"/admin/articles/" + article.id} aria-label="Edit artikel"><ExternalLink size={15} /></MediaLink></td>
              </tr>
            ))}
            {data.articles.length === 0 ? (
              <tr><td colSpan={6} className="admin-table-empty"><FileText size={22} /><strong>Belum ada artikel</strong><span>Mulai dengan membuat artikel pertama Asakai Media.</span></td></tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </>
  );
}
