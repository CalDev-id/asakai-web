import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import MediaLink from "@media/components/media-link";
import { AdminLoginForm } from "@media/components/admin-login-form";
import { mediaServerFetch } from "@media/lib/server-api";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: null },
};

export default async function AdminLoginPage() {
  const session = await mediaServerFetch("/api/v1/admin/me");
  if (session.ok) redirect("/media/admin");

  return (
    <main className="admin-login-page">
      <section className="admin-login-card" aria-labelledby="admin-login-title">
        <MediaLink className="admin-login-back" href="/media">
          <ArrowLeft size={14} /> Kembali ke Asakai Media
        </MediaLink>
        <div className="admin-login-brand">
          <span className="admin-login-mark">A</span>
          <span><strong>ASAKAI</strong><small>MEDIA WORKSPACE</small></span>
        </div>
        <div className="admin-login-heading">
          <span className="admin-login-kicker"><ShieldCheck size={13} /> AREA ADMINISTRATOR</span>
          <h1 id="admin-login-title">Selamat datang kembali.</h1>
          <p>Masuk menggunakan akun Admin atau Super Admin untuk mengelola publikasi Asakai Media.</p>
        </div>
        <AdminLoginForm />
        <p className="admin-login-footnote">Akses terbatas. Pendaftaran akun publik tidak tersedia.</p>
      </section>
      <p className="admin-login-copyright">ASAKAI MEDIA · EDITORIAL MANAGEMENT</p>
    </main>
  );
}
