"use client";

import Image from "next/image";
import { FileImage } from "lucide-react";
import { useAdminData } from "@media/lib/admin-data";
import { AdminPageDataError, AdminPageDataLoading } from "@media/components/admin-data-loading";

type MediaItem = {
  id: string;
  url: string;
  originalName: string;
  sizeBytes: number;
  mimeType: string;
  altText: string | null;
  attribution: string | null;
  createdAt: string;
  deletedAt: string | null;
  creatorName: string;
  usedBy: string[];
};

export function AdminMediaClient() {
  const { data, loading, error } = useAdminData<{ assets: MediaItem[] }>("media");
  if (!data) return loading
    ? <AdminPageDataLoading message="Memuat Media Library..." />
    : <AdminPageDataError title="Media Library belum dapat dimuat" message={error?.message ?? "Coba muat ulang halaman."} />;

  return (
    <>
      <div className="admin-topline"><span className="admin-breadcrumb">Workspace / Media Library / Audit</span></div>
      <h1 className="admin-title">Media Library</h1>
      <p className="admin-intro">Inventaris dan audit gambar yang tersimpan di HomeServer. Gambar hanya diunggah melalui form artikel; halaman ini bersifat baca-saja.</p>
      <div className="admin-media-heading">
        <div><p className="admin-form-eyebrow">MEDIA AUDIT · READ ONLY</p><h2>Aset tersimpan <span>{data.assets.length}</span></h2></div>
      </div>
      {data.assets.length ? (
        <div className="admin-media-grid">
          {data.assets.map((asset) => {
            const active = !asset.deletedAt;
            return (
              <article className="admin-media-card" key={asset.id}>
                <div className="admin-media-preview">
                  {active ? <Image src={asset.url} alt={asset.altText ?? asset.originalName} width={420} height={260} sizes="(max-width: 580px) calc(100vw - 48px), (max-width: 900px) calc(50vw - 32px), 360px" loading="lazy" decoding="async" /> : <FileImage size={28} aria-label="Media sudah dihapus" />}
                </div>
                <div className="admin-media-card-body">
                  <strong title={asset.originalName}>{asset.originalName}</strong>
                  <small>{(asset.sizeBytes / 1024).toFixed(0)} KB · {asset.mimeType}</small>
                  <small>Diunggah oleh {asset.creatorName} · {new Date(asset.createdAt).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })}</small>
                  {asset.altText ? <p>Alt: {asset.altText}</p> : null}
                  {asset.attribution ? <small>Kredit: {asset.attribution}</small> : null}
                  <div className="admin-media-audit-status">
                    <span className={"admin-status-pill " + (active && asset.usedBy.length ? "published" : "")}>
                      {!active ? "Dihapus" : asset.usedBy.length ? "Dipakai artikel" : "Belum dipakai"}
                    </span>
                    {active && asset.usedBy.length ? <small>{asset.usedBy.length} artikel</small> : null}
                  </div>
                  {active && asset.usedBy.length ? (
                    <ul className="admin-media-used-by">
                      {asset.usedBy.slice(0, 4).map((title, index) => <li key={asset.id + "-" + index}>{title}</li>)}
                      {asset.usedBy.length > 4 ? <li>+{asset.usedBy.length - 4} artikel lainnya</li> : null}
                    </ul>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="admin-media-empty"><FileImage size={26} /><strong>Belum ada gambar</strong><span>Gambar akan tercatat di sini setelah diunggah melalui form artikel.</span></div>
      )}
    </>
  );
}
