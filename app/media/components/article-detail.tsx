import Link from "@media/components/media-link";
import { SafeArticleImage } from "@media/components/safe-article-image";
import { ArrowLeft, CalendarDays, ChevronRight, Clock3, ExternalLink, UserRound } from "lucide-react";
import type { HomeStory } from "@media/lib/homepage-samples";
import type { PublicArticle, PublicArticleSummary } from "@media/lib/content";
import type { Locale } from "@media/lib/site";
import { RichArticleContent } from "@media/components/rich-article-content";
import "@media/article-reader.css";

function displayDate(value: string, locale: Locale) {
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(value);
  return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-GB", {
    dateStyle: "medium", timeZone: dateOnly ? "UTC" : "Asia/Jakarta",
  }).format(new Date(value));
}

function validDate(value?: string): value is string {
  return !!value && Number.isFinite(Date.parse(value));
}

export function ArticleDetail({
  article, related, previewRelated, locale,
}: {
  article: PublicArticle;
  related: PublicArticleSummary[];
  previewRelated?: HomeStory[];
  locale: Locale;
}) {
  const id = locale === "id";
  const published = validDate(article.publishedAt) ? article.publishedAt : undefined;
  const updated = validDate(article.updatedAt) && published &&
    Date.parse(article.updatedAt) - Date.parse(published) >= 60000 ? article.updatedAt : undefined;
  const stories = previewRelated?.filter(item => item.slug !== article.slug).slice(0, 3).map(item => ({
    slug: item.slug, href: item.href, title: item.title, categoryName: item.categoryName,
    image: item.image, alt: item.imageAlt, date: item.date, sample: true,
  })) ?? related.filter(item => article.isSample || !item.isSample).slice(0, 3).map(item => ({
    slug: item.slug, href: "/" + locale + "/article/" + item.slug, title: item.title,
    categoryName: item.categoryName, image: item.featuredImageUrl,
    alt: item.featuredImageAlt ?? item.title, date: item.publishedAt, sample: item.isSample,
  }));

  return (
    <div className="article-reader">
      <div className="container reader-container">
        <nav className="reader-breadcrumb" aria-label={id ? "Jejak navigasi" : "Breadcrumb"}>
          <Link href={"/" + locale}>Asakai Media</Link>
          <ChevronRight size={15} aria-hidden="true" />
          <Link href={"/" + locale + "/" + article.categoryId}>{article.categoryName}</Link>
        </nav>
        <article>
          <header className="reader-header">
            <Link className="reader-category" href={"/" + locale + "/" + article.categoryId}>{article.categoryName}</Link>
            <h1>{article.title}</h1>
            {article.excerpt && <p className="reader-excerpt">{article.excerpt}</p>}
            <div className="reader-meta">
              {article.authorName && <span><UserRound size={16} aria-hidden="true" />{article.authorName}</span>}
              {published && <span><CalendarDays size={16} aria-hidden="true" /><time dateTime={published}>{displayDate(published, locale)}</time></span>}
              {article.readMinutes > 0 && <span><Clock3 size={16} aria-hidden="true" />{article.readMinutes} {id ? "menit baca" : "min read"}</span>}
            </div>
          </header>
          {article.featuredImageUrl && <figure className="reader-cover">
            <SafeArticleImage src={article.featuredImageUrl} alt={article.featuredImageAlt ?? article.title}
              width={1200} height={675} sizes="(max-width: 1100px) 90vw, 1000px"
              unoptimized={(article.featuredImageUrl.startsWith("/media-news-samples/") || article.featuredImageUrl.startsWith("https://"))} priority />
          </figure>}
          <div className="reader-content">
            {article.contentJson ? <RichArticleContent document={article.contentJson} /> :
              article.sections.map((section, index) => (
                <section key={section.heading || index}>
                  {section.heading && <h2>{section.heading}</h2>}
                  {section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
                </section>
              ))}
            {updated && <p className="reader-updated"><time dateTime={updated}>{id ? "Diperbarui" : "Updated"} {displayDate(updated, locale)}</time></p>}
            {article.sources.length > 0 && <aside className="reader-sources">
              <h2>{id ? "Sumber" : "Sources"}</h2>
              <ul>{article.sources.map(source => <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}<ExternalLink size={14} aria-hidden="true" /></a>
              </li>)}</ul>
            </aside>}
            <Link className="reader-back" href={"/" + locale + "/news"}><ArrowLeft size={16} />{id ? "Kembali ke berita" : "Back to news"}</Link>
          </div>
        </article>
        {stories.length > 0 && <section className="reader-related">
          <h2>{id ? "Berita terkait" : "Related stories"}</h2>
          <div className="reader-related-grid">
            {stories.map(story => <article key={story.slug} className="reader-related-card">
              <Link href={story.href} prefetch={false}>
                {story.image && <div className="reader-related-image"><SafeArticleImage src={story.image} alt={story.alt}
                  width={720} height={405} sizes="(max-width: 650px) 90vw, 330px"
                  unoptimized={(story.image.startsWith("/media-news-samples/") || story.image.startsWith("https://"))} /></div>}
                <div className="reader-related-copy">
                  <span>{story.categoryName}</span>
                  <h3>{story.title}</h3>
                  {validDate(story.date) && <time dateTime={story.date}>{displayDate(story.date, locale)}</time>}
                </div>
              </Link>
            </article>)}
          </div>
        </section>}
      </div>
    </div>
  );
}
