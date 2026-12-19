import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";
import MediaLink from "@media/components/media-link";
import "./login-theme.css";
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
      <header className="admin-login-top">
        <Link href="/" className="admin-login-wordmark" aria-label="Beranda Asakai">asakai<span>.</span></Link>
        <MediaLink className="admin-login-back" href="/media">
          <ArrowLeft size={16} aria-hidden="true" /> Kembali ke Media
        </MediaLink>
      </header>
      <div className="admin-login-center">
        <div className="admin-login-studio" aria-hidden="true">
          <div className="admin-login-studio-art">
            <div className="admin-login-studio-ring admin-login-studio-ring-one" />
            <div className="admin-login-studio-ring admin-login-studio-ring-two" />
            <img className="admin-login-studio-image admin-login-studio-image-one" src="/media-news-samples/demon-slayer.webp" alt="" />
            <img className="admin-login-studio-image admin-login-studio-image-two" src="/media-news-samples/apothecary.webp" alt="" />
            <img className="admin-login-studio-image admin-login-studio-image-three" src="/media-news-samples/haikyu.webp" alt="" />
          </div>
          <div className="admin-login-studio-content">
            <span className="admin-login-studio-kicker">asakai<span>.</span> media</span>
            <div className="admin-login-studio-title">Where stories<br />come to <em>life.</em></div>
            <p>Anime · Manga · Gaming · VTuber · Culture</p>
          </div>
        </div>
        <section className="admin-login-card" aria-labelledby="admin-login-title">
          <div className="admin-login-icon"><ShieldCheck size={26} aria-hidden="true" /></div>
          <div className="admin-login-heading">
            <h1 id="admin-login-title">Masuk ke Asakai Media</h1>
            <p>Kelola publikasi dan konten editorial dari akun administrator kamu.</p>
          </div>
          <AdminLoginForm />
          <p className="admin-login-footnote">Akses khusus administrator.</p>
        </section>
      </div>
      <p className="admin-login-copyright">© Asakai · Media Admin</p>
    </main>
  );
}
