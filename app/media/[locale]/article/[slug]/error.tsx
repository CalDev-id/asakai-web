"use client";

export default function ArticleError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <div className="container content-page">
    <h1>Artikel sementara tidak tersedia</h1>
    <p>Silakan coba lagi. Article temporarily unavailable.</p>
    <button type="button" onClick={reset}>Coba lagi / Retry</button>
  </div>;
}
