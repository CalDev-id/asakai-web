"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import "./admin-articles.css";
import { CheckCircle2, ChevronLeft, ChevronRight, ExternalLink, FileText, ImageOff, Plus, Search } from "lucide-react";
import MediaLink from "@media/components/media-link";
import { prefetchAdminData } from "@media/lib/admin-data";
import { formatPublicationDate } from "@media/lib/publication-date";
import type { ArticleListRow } from "@media/lib/article-list";
import { DeleteArticleButton } from "@media/components/delete-article-button";
import { AdminArticlesDataLoading, AdminPageDataError } from "@media/components/admin-data-loading";

type ArticleRow = ArticleListRow & { views: number | null };
type ArticlePage = { articles: ArticleRow[]; total: number; page: number; pageSize: number; viewsAvailable: boolean };
const emptyFilters = { q: "", category: "", from: "", to: "", sort: "newest" };
const categories = [["anime", "Anime"], ["manga", "Manga"], ["gaming", "Gaming"], ["vtuber", "VTuber"], ["culture", "Japanese Culture"]];

function ArticleThumbnail({ url }: { url?: string | null }) {
  return <span className="admin-article-thumbnail">
    {url ? <Image src={url} alt="" width={80} height={56} sizes="80px" unoptimized={url.startsWith("https://")} /> : <ImageOff size={18} aria-hidden="true" />}
  </span>;
}

export function AdminArticlesClient() {
  const [draft, setDraft] = useState(emptyFilters);
  const [filters, setFilters] = useState(emptyFilters);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  const [revision, setRevision] = useState(0);
  const [data, setData] = useState<ArticlePage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleted, setDeleted] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    const params = new URLSearchParams({ ...filters, page: String(page), pageSize: String(pageSize) });
    fetch("/media/admin/article-list-data?" + params, { cache: "no-store", credentials: "same-origin", signal: controller.signal })
      .then(async response => {
        if (response.status === 401) { window.location.replace("/media/login/"); return null; }
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Daftar artikel tidak dapat dimuat.");
        return result as ArticlePage;
      })
      .then(result => { if (!controller.signal.aborted && result) setData(result); })
      .catch(cause => { if (!controller.signal.aborted) setError(cause instanceof Error ? cause.message : "Daftar artikel tidak dapat dimuat."); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [filters, page, pageSize, revision]);

  function applyFilters(event: React.FormEvent) {
    event.preventDefault();
    setPage(1);
    setFilters({ ...draft, q: draft.q.trim() });
  }
  function resetFilters() {
    setDraft(emptyFilters);
    setFilters({ ...emptyFilters });
    setPage(1);
  }
  function onDeleted() {
    setDeleted(true);
    setRevision(value => value + 1);
  }
  const [created, setCreated] = useState(false);
  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("created") === "1") {
      setCreated(true);
      url.searchParams.delete("created");
      window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    }
  }, []);
  if (!data) return loading
    ? <AdminArticlesDataLoading />
    : <AdminPageDataError title="Daftar artikel belum dapat dimuat" message={error || "Coba muat ulang halaman."} />;

  return (
    <>
      <div className="admin-topline">
        <span className="admin-breadcrumb">Workspace / Artikel</span>
        <MediaLink
          className="admin-button admin-button-primary"
          href="/admin/articles/new"
          prefetch={true}
          onMouseEnter={() => void prefetchAdminData("categories").catch(() => undefined)}
          onFocus={() => void prefetchAdminData("categories").catch(() => undefined)}
          onTouchStart={() => void prefetchAdminData("categories").catch(() => undefined)}
        >
          <Plus size={15} /> Tulis artikel
        </MediaLink>
      </div>
      {created && <div className="admin-article-success" role="status"><CheckCircle2 size={18} /><span>Artikel berhasil dibuat dan diterbitkan.</span><button type="button" onClick={() => setCreated(false)} aria-label="Tutup notifikasi">×</button></div>}
      {deleted && <div className="admin-article-success" role="status"><CheckCircle2 size={18} /><span>Artikel berhasil dihapus.</span><button type="button" onClick={() => setDeleted(false)} aria-label="Tutup notifikasi">×</button></div>}
      <h1 className="admin-title">Artikel</h1>
      <p className="admin-intro">Semua artikel di sini sudah terbit. Buat artikel baru untuk langsung menayangkannya.</p>
      <form className="admin-article-filters" onSubmit={applyFilters}>
        <label className="admin-article-search"><span>Cari judul</span><input className="admin-input" value={draft.q} onChange={e => setDraft({ ...draft, q: e.target.value })} placeholder="Cari artikel..." maxLength={100} /></label>
        <label><span>Kategori</span><select className="admin-input" value={draft.category} onChange={e => setDraft({ ...draft, category: e.target.value })}><option value="">Semua kategori</option>{categories.map(([key, name]) => <option key={key} value={key}>{name}</option>)}</select></label>
        <label><span>Terbit dari (WIB)</span><input className="admin-input" type="date" value={draft.from} max={draft.to || undefined} onChange={e => setDraft({ ...draft, from: e.target.value })} /></label>
        <label><span>Terbit sampai (WIB)</span><input className="admin-input" type="date" value={draft.to} min={draft.from || undefined} onChange={e => setDraft({ ...draft, to: e.target.value })} /></label>
        <label><span>Urutkan</span><select className="admin-input" value={draft.sort} onChange={e => setDraft({ ...draft, sort: e.target.value })}><option value="newest">Terbaru</option><option value="oldest">Terlama</option><option value="views" disabled={!data.viewsAvailable}>Terbanyak dilihat</option></select></label>
        <button className="admin-button admin-button-primary" type="submit" disabled={loading}><Search size={16} /> Filter</button>
        <button className="admin-button admin-button-secondary" type="button" onClick={resetFilters}>Reset</button>
      </form>
      {error && <p className="admin-form-error" role="alert">{error}</p>}
      <div className="admin-table-wrap" aria-busy={loading}>
        <table className="admin-table">
          <thead><tr><th>Artikel</th><th>Kategori</th><th>Indonesia</th><th>English</th><th>Tanggal publish</th><th className="admin-article-views">Tayangan · 30 hari</th><th>Aksi</th></tr></thead>
          <tbody>
            {data.articles.map((article) => (
              <tr key={article.id}>
                <td>
                  <div className="admin-article-cell"><ArticleThumbnail url={article.featuredImageUrl} /><div>
                  <MediaLink
                    className="admin-table-title"
                    href={"/admin/articles/" + article.id}
                    onMouseEnter={() => void prefetchAdminData("articles/" + article.id).catch(() => undefined)}
                    onFocus={() => void prefetchAdminData("articles/" + article.id).catch(() => undefined)}
                    onTouchStart={() => void prefetchAdminData("articles/" + article.id).catch(() => undefined)}
                  >
                    {article.idTitle}
                  </MediaLink>
                  <span className="admin-table-subtitle">{article.idSlug}</span>
                  </div></div>
                </td>
                <td>{article.categoryName}</td>
                <td><span className="admin-status-pill published">{article.idStatus === "PUBLISHED" ? "Terbit" : "—"}</span></td>
                <td><span className="admin-status-pill published">{article.enStatus === "PUBLISHED" ? "Terbit" : "—"}</span></td>
                <td>{formatPublicationDate(article.publishedAt ?? undefined, "id") || "—"}</td>
                <td className="admin-article-views">{article.views === null ? "—" : article.views.toLocaleString("id-ID")}</td>
                <td><div className="admin-article-actions">
                  <MediaLink
                    className="admin-icon-link"
                    href={"/admin/articles/" + article.id}
                    aria-label="Edit artikel"
                    onMouseEnter={() => void prefetchAdminData("articles/" + article.id).catch(() => undefined)}
                    onFocus={() => void prefetchAdminData("articles/" + article.id).catch(() => undefined)}
                    onTouchStart={() => void prefetchAdminData("articles/" + article.id).catch(() => undefined)}
                  >
                    <ExternalLink size={15} />
                  </MediaLink>
                  {!loading && <DeleteArticleButton id={article.id} title={article.idTitle} compact onDeleted={onDeleted} />}
                </div></td>
              </tr>
            ))}
            {data.articles.length === 0 ? (
              <tr><td colSpan={7} className="admin-table-empty"><FileText size={22} /><strong>Tidak ada artikel ditemukan</strong><span>Ubah filter atau buat artikel baru.</span></td></tr>
            ) : null}
          </tbody>
        </table>
      </div>
      <div className="admin-article-pagination">
        <span>{data.total ? "Menampilkan " + ((data.page - 1) * data.pageSize + 1) + "–" + Math.min(data.page * data.pageSize, data.total) + " dari " + data.total + " artikel" : "0 artikel"}{loading ? " · Memuat..." : ""}</span>
        <div>
          <label>Per halaman <select className="admin-input" value={pageSize} onChange={e => { setPageSize(Number(e.target.value)); setPage(1); }}>{[10, 25, 50, 100].map(size => <option key={size}>{size}</option>)}</select></label>
          <button className="admin-button admin-button-secondary" type="button" aria-label="Halaman sebelumnya" disabled={loading || data.page <= 1} onClick={() => setPage(data.page - 1)}><ChevronLeft size={18} /></button>
          <span>Halaman {data.page} / {Math.max(1, Math.ceil(data.total / data.pageSize))}</span>
          <button className="admin-button admin-button-secondary" type="button" aria-label="Halaman berikutnya" disabled={loading || data.page >= Math.ceil(data.total / data.pageSize)} onClick={() => setPage(data.page + 1)}><ChevronRight size={18} /></button>
        </div>
      </div>
      <p className="admin-article-analytics-note">{data.viewsAvailable ? "Tayangan GA4 menggabungkan versi ID dan EN selama 30 hari terakhir; data dapat tertunda 24–48 jam." : "Data tayangan tidak tersedia untuk sesi ini."}</p>
    </>
  );
}
