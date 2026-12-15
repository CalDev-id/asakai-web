import Link from "@media/components/media-link";
import Image from "next/image";
import { ArrowLeft, Clock3 } from "lucide-react";
import { ArticleCard } from "@media/components/article-card";
import type { PublicArticle, PublicArticleSummary } from "@media/lib/content";
import type { Locale } from "@media/lib/site";
import { RichArticleContent } from "@media/components/rich-article-content";

export function ArticleDetail({
  article,
  related,
  locale,
}: {
  article: PublicArticle;
  related: PublicArticleSummary[];
  locale: Locale;
}) {
  const formatDate = (date: string) => new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-GB", {
    dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Jakarta",
  }).format(new Date(date)) + " WIB";
  const published = article.publishedAt && Number.isFinite(Date.parse(article.publishedAt)) ? article.publishedAt : undefined;
  const updated = article.updatedAt && published && Date.parse(article.updatedAt) - Date.parse(published) >= 60000 ? article.updatedAt : undefined;
  const visibleRelated = related.filter(item => article.isSample || !item.isSample);
  return (
    <div className="content-page">
      <div className="container article-container">
        <Link className="back-link" href={"/" + locale + "/news"}>
          <ArrowLeft size={15} /> {locale === "id" ? "Kembali ke berita" : "Back to stories"}
        </Link>

        <article>
          <header className="article-detail-header">
            <div className="article-card-meta">
              <Link className="category-label" href={"/" + locale + "/" + article.categoryId}>{article.categoryName}</Link>
              {article.isSample && <span className="preview-label">{locale === "id" ? "Contoh konten" : "Sample content"}</span>}
            </div>
            <h1>{article.title}</h1>
            <p className="article-detail-excerpt">{article.excerpt}</p>
            <div className="article-byline">
              <span>{article.authorName}</span>
              <span className="byline-separator">·</span>
              <span><Clock3 size={14} /> {article.readMinutes} {locale === "id" ? "menit baca" : "min read"}</span>
            </div>
            {!article.isSample && published && <p className="article-byline">
              <time dateTime={published}>{locale === "id" ? "Terbit" : "Published"}: {formatDate(published)}</time>
              {updated && <><span className="byline-separator">·</span><time dateTime={updated}>{locale === "id" ? "Diperbarui" : "Updated"}: {formatDate(updated)}</time></>}
            </p>}
          </header>

          <div className={"article-detail-visual article-visual-" + article.categoryId}>
            {article.featuredImageUrl ? (
              <Image className="article-detail-cover" src={article.featuredImageUrl} alt={article.featuredImageAlt ?? article.title} width={1200} height={675} sizes="(max-width: 760px) 100vw, 860px" />
            ) : <span className="article-detail-symbol">{article.symbol}</span>}
            <span className="article-visual-kicker">ASAKAI / EDITORIAL</span>
            <span className="article-visual-index">{article.categoryId.toUpperCase()}</span>
          </div>

          <div className="article-body">
            {article.isSample && (
              <div className="sample-content-notice">
                {locale === "id"
                  ? "Ini adalah artikel contoh untuk pratinjau desain. Konten ini bukan berita aktual dan belum menggunakan referensi eksternal."
                  : "This is a sample article for design preview. It is not real-world news and does not use external references."}
              </div>
            )}
            {article.contentJson ? (
              <RichArticleContent document={article.contentJson} />
            ) : (
              article.sections.map((section, index) => (
                <section key={section.heading || index}>
                  {section.heading && <h2>{section.heading}</h2>}
                  {section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
                </section>
              ))
            )}
            <div className="source-note">
              <strong>{locale === "id" ? "Referensi dan sumber" : "References and sources"}</strong>
              {article.sources.length > 0 ? (
                <ul>
                  {article.sources.map((source) => (
                    <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer noopener">{source.label}</a></li>
                  ))}
                </ul>
              ) : (
                <p>{article.isSample
                  ? (locale === "id" ? "Belum ada referensi eksternal pada konten contoh ini." : "No external references are attached to this sample content.")
                  : (locale === "id" ? "Redaksi belum mencantumkan referensi eksternal." : "The editorial team has not added external references.")}</p>
              )}
            </div>
          </div>
        </article>

        {visibleRelated.length > 0 && (
          <section className="related-section">
            <div className="section-heading">
              <p className="section-kicker">{locale === "id" ? "LANJUTKAN MEMBACA" : "KEEP READING"}</p>
              <h2 className="section-title">{locale === "id" ? "Cerita terkait" : "Related stories"}</h2>
            </div>
            <div className="article-grid">
              {visibleRelated.map((item) => <ArticleCard key={item.slug} article={item} locale={locale} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
