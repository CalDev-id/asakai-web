"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import "./admin-articles.css";
import { CheckCircle2, ExternalLink, FileText, ImageOff, Plus } from "lucide-react";
import MediaLink from "@media/components/media-link";
import { prefetchAdminData, useAdminData } from "@media/lib/admin-data";
import { AdminArticlesDataLoading, AdminPageDataError } from "@media/components/admin-data-loading";

type ArticleRow = {
  id: string;
  categoryName: string;
  idTitle: string;
  idSlug: string;
  idStatus: string | null;
  enStatus: string | null;
  updatedAt: string;
};

function ArticleThumbnail({ id }: { id: string }) {
  const container = useRef<HTMLSpanElement>(null);
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    const node = container.current;
    if (!node) return;
    let active = true;
    const load = () => {
      void prefetchAdminData("articles/" + id).then(value => {
        const image = (value as { initial?: { featuredImage?: { url?: string } | null } }).initial?.featuredImage;
        if (active && image?.url) setUrl(image.url);
      }).catch(() => undefined);
    };
    if (!("IntersectionObserver" in window)) { load(); return () => { active = false; }; }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); load(); }
    }, { rootMargin: "100px" });
    observer.observe(node);
    return () => { active = false; observer.disconnect(); };
  }, [id]);
  return <span ref={container} className="admin-article-thumbnail">
    {url ? <Image src={url} alt="" width={80} height={56} sizes="80px" unoptimized={url.startsWith("https://")} /> : <ImageOff size={18} aria-hidden="true" />}
  </span>;
}

export function AdminArticlesClient() {
  const { data, loading, error } = useAdminData<{ articles: ArticleRow[] }>("articles");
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
    : <AdminPageDataError title="Daftar artikel belum dapat dimuat" message={error?.message ?? "Coba muat ulang halaman."} />;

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
      <h1 className="admin-title">Artikel</h1>
      <p className="admin-intro">Semua artikel di sini sudah terbit. Buat artikel baru untuk langsung menayangkannya.</p>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>Artikel</th><th>Kategori</th><th>Indonesia</th><th>English</th><th>Diperbarui</th><th></th></tr></thead>
          <tbody>
            {data.articles.map((article) => (
              <tr key={article.id}>
                <td>
                  <div className="admin-article-cell"><ArticleThumbnail id={article.id} /><div>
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
                <td>{new Date(article.updatedAt).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })}</td>
                <td>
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
                </td>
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
