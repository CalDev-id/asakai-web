import { ArticleCard } from "@media/components/article-card";
import { PageHeading } from "@media/components/page-heading";
import type { PublicArticleSummary } from "@media/lib/content";
import { getCategory, type CategoryId, type Locale } from "@media/lib/site";

export function CategoryPage({
  categoryId,
  locale,
  articles,
}: {
  categoryId: CategoryId;
  locale: Locale;
  articles: PublicArticleSummary[];
}) {
  const category = getCategory(categoryId);
  if (!category) return null;

  return (
    <div className="content-page">
      <div className="container">
        <PageHeading
          eyebrow={locale === "id" ? "KANAL EDITORIAL" : "EDITORIAL CHANNEL"}
          title={category.name[locale]}
          description={category.description[locale]}
        />
        {articles.some((article) => article.isSample) && (
          <div className="listing-note">
            {locale === "id"
              ? "Konten yang ditampilkan merupakan contoh editorial untuk pratinjau desain, bukan berita aktual."
              : "The content shown is editorial sample material for design preview, not real-world news."}
          </div>
        )}
        {articles.length > 0 ? (
          <div className="article-grid">
            {articles.map((article) => <ArticleCard key={article.slug} article={article} locale={locale} />)}
          </div>
        ) : (
          <p className="empty-results">{locale === "id" ? "Belum ada artikel yang diterbitkan dalam kategori ini." : "There are no published articles in this category yet."}</p>
        )}
      </div>
    </div>
  );
}
