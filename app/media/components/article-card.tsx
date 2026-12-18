import Link from "@media/components/media-link";
import { SafeArticleImage } from "@media/components/safe-article-image";
import { ArrowUpRight } from "lucide-react";
import type { PublicArticleSummary } from "@media/lib/content";
import type { Locale } from "@media/lib/site";

function formatPublishedDate(value: string | undefined, locale: Locale) {
  if (!value || !Number.isFinite(Date.parse(value))) return "";
  return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-GB", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  }).format(new Date(value));
}

export function ArticleCard({
  article,
  locale,
}: {
  article: PublicArticleSummary;
  locale: Locale;
}) {
  return (
    <article className="article-card">
      <Link className={"article-visual article-visual-" + article.categoryId} href={"/" + locale + "/article/" + article.slug} aria-label={article.title}>
        {article.featuredImageUrl ? (
          <SafeArticleImage className="article-visual-image" src={article.featuredImageUrl} alt={article.featuredImageAlt ?? article.title} width={720} height={420} sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw" unoptimized={article.featuredImageUrl.startsWith("https://")} />
        ) : <span className="article-visual-symbol" aria-hidden="true">{article.symbol}</span>}
        <span className="article-visual-kicker">ASAKAI / EDITORIAL</span>
        <span className="article-visual-index">{article.categoryId.toUpperCase()}</span>
      </Link>
      <div className="article-card-content">
        <div className="article-card-meta">
          <Link className="category-label" href={"/" + locale + "/" + article.categoryId}>{article.categoryName}</Link>
        </div>
        <h2 className="article-card-title">
          <Link href={"/" + locale + "/article/" + article.slug}>{article.title}</Link>
        </h2>
        <p className="article-card-excerpt">{article.excerpt}</p>
        <div className="article-card-bottom">
          <span>{formatPublishedDate(article.publishedAt, locale)}</span>
          <Link href={"/" + locale + "/article/" + article.slug} aria-label={locale === "id" ? "Baca artikel" : "Read article"}>
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
