"use client";

import { useState } from "react";
import Image from "next/image";
import type { AnalyticsReport } from "@media/lib/ga4-report";
import { ArrowRight, BookOpen, UserRound, Eye, ImageOff } from "lucide-react";
import { AdminAnalyticsPanel } from "@media/components/admin-analytics-panel";
import MediaLink from "@media/components/media-link";
import { prefetchAdminData, useAdminData } from "@media/lib/admin-data";
import { AdminPageDataError, AdminPageDataLoading } from "@media/components/admin-data-loading";

type DashboardData = {
  adminName: string;
  adminRole: "SUPER_ADMIN" | "ADMIN";
  stats: { postsCount: number; publishedCount: number; mediaCount: number };
  recentPosts: { id: string; title: string; slug: string; updatedAt: string }[];
};

function RecentThumbnail({ id }: { id: string }) {
  const { data } = useAdminData<{ initial?: { featuredImage?: { url: string; originalName: string } | null } }>("articles/" + id);
  const image = data?.initial?.featuredImage;
  return <span className="dashboard-recent-thumbnail">
    {image?.url ? <Image src={image.url} alt="" width={96} height={64} sizes="96px" unoptimized={image.url.startsWith("https://")} /> : <ImageOff size={18} aria-hidden="true" />}
  </span>;
}

export function AdminDashboardClient() {
  const { data, loading, error } = useAdminData<DashboardData>("dashboard");
  const [analytics, setAnalytics] = useState<AnalyticsReport | null>(null);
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
        {data.adminRole === "SUPER_ADMIN" && <>
        <div className="admin-stat-card"><span><UserRound size={17} /></span><strong>{analytics ? analytics.users.toLocaleString("id-ID") : "—"}</strong><small>Pengguna aktif · 30 hari</small></div>
        <div className="admin-stat-card"><span><Eye size={17} /></span><strong>{analytics ? analytics.views.toLocaleString("id-ID") : "—"}</strong><small>Tayangan halaman · 30 hari</small></div>
        </>}
      </div>
      {data.adminRole === "SUPER_ADMIN" && <AdminAnalyticsPanel onReport={setAnalytics} />}
      <section className="admin-recent-section">
        <div className="admin-section-heading">
          <div><h2>Artikel terbaru</h2></div>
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
              <RecentThumbnail id={post.id} /><span><strong>{post.title}</strong><small>{post.slug}</small></span>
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
