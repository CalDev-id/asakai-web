"use client";

import { ArrowRight, BookOpen, ExternalLink, FileImage, Globe2 } from "lucide-react";
import MediaLink from "@media/components/media-link";
import { prefetchAdminData, useAdminData } from "@media/lib/admin-data";
import { AdminPageDataError, AdminPageDataLoading } from "@media/components/admin-data-loading";

type DashboardData = {
  adminName: string;
  adminRole: "SUPER_ADMIN" | "ADMIN";
  stats: { postsCount: number; publishedCount: number; mediaCount: number };
  recentPosts: { id: string; title: string; slug: string; updatedAt: string }[];
};

export function AdminDashboardClient() {
  const { data, loading, error } = useAdminData<DashboardData>("dashboard");
  const warmArticles = () => {
    void prefetchAdminData("articles").catch(() => undefined);
  };
  const warmArticleEditor = (id: string) => {
    void prefetchAdminData("articles/" + id).catch(() => undefined);
  };
  if (!data) return loading
    ? <AdminPageDataLoading />
    : <AdminPageDataError title="Ringkasan belum dapat dimuat" message={error?.message ?? "Coba muat ulang halaman."} />;

  return (
    <>
      <div className="admin-topline">
        <span className="admin-breadcrumb">Workspace / Overview</span>
        <span className="admin-status">{data.adminRole === "SUPER_ADMIN" ? "Super Admin" : "Admin"}</span>
      </div>
      <h1 className="admin-title">Selamat datang, {data.adminName}.</h1>
      <p className="admin-intro">Ringkasan aktivitas editorial Asakai Media. Kelola artikel bilingual dari satu workspace.</p>
      <div className="admin-stats-grid">
        <div className="admin-stat-card"><span><BookOpen size={17} /></span><strong>{data.stats.postsCount}</strong><small>Total artikel</small></div>
        <div className="admin-stat-card"><span><Globe2 size={17} /></span><strong>{data.stats.publishedCount}</strong><small>Terjemahan terbit</small></div>
        <div className="admin-stat-card"><span><FileImage size={17} /></span><strong>{data.stats.mediaCount}</strong><small>Media tersimpan</small></div>
      </div>
      {data.adminRole === "SUPER_ADMIN" && (
        <section className="admin-analytics-panel" aria-labelledby="analytics-title">
          <div className="admin-section-heading">
            <div><p className="admin-form-eyebrow">GOOGLE ANALYTICS</p><h2 id="analytics-title">Kunjungan website</h2></div>
            <a className="admin-text-link" href="https://datastudio.google.com/reporting/947e2e2f-e060-484d-b0bd-2d35348082b3/page/t4gFG" target="_blank" rel="noopener noreferrer">
              Buka laporan <ExternalLink size={14} />
            </a>
          </div>
          <p className="admin-analytics-note">Grafik tayangan harian dari GA4. Gunakan akun Google yang memiliki akses laporan.</p>
          <iframe
            title="Grafik kunjungan website Asakai"
            src="https://datastudio.google.com/embed/reporting/947e2e2f-e060-484d-b0bd-2d35348082b3/page/t4gFG"
            loading="lazy"
            referrerPolicy="no-referrer"
            sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
          />
        </section>
      )}
      <section className="admin-recent-section">
        <div className="admin-section-heading">
          <div><p className="admin-form-eyebrow">EDITORIAL WORKFLOW</p><h2>Artikel terbaru</h2></div>
          <MediaLink
            className="admin-text-link"
            href="/admin/articles"
            prefetch={true}
            onMouseEnter={warmArticles}
            onFocus={warmArticles}
            onTouchStart={warmArticles}
          >
            Lihat semua <ArrowRight size={14} />
          </MediaLink>
        </div>
        <div className="admin-recent-list">
          {data.recentPosts.map((post) => (
            <MediaLink
              className="admin-recent-item"
              href={"/admin/articles/" + post.id}
              key={post.id}
              onMouseEnter={() => warmArticleEditor(post.id)}
              onFocus={() => warmArticleEditor(post.id)}
              onTouchStart={() => warmArticleEditor(post.id)}
            >
              <span><strong>{post.title}</strong><small>{post.slug}</small></span>
              <span className="admin-recent-date">{new Date(post.updatedAt).toLocaleDateString("id-ID", { day: "2-digit", month: "short" })}</span>
            </MediaLink>
          ))}
          {data.recentPosts.length === 0 ? (
            <div className="admin-recent-empty">
              <p>Belum ada artikel yang dibuat.</p>
              <MediaLink className="admin-button admin-button-primary" href="/admin/articles/new" prefetch={true}>Tulis artikel pertama</MediaLink>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
