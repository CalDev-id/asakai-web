import { ArrowRight, Newspaper } from "lucide-react";
import Link from "@media/components/media-link";
import { MediaTopicNav } from "@media/components/media-topic-nav";
import { StoryCard, StoryImage, StoryMeta } from "@media/components/news-story";
import { getCategoryStories } from "@media/lib/homepage-samples";
import type { PublicArticleSummary } from "@media/lib/content";
import { categories, getCategory, type CategoryId, type Locale } from "@media/lib/site";
import "@media/news-home.css";

export function CategoryPage({ categoryId, locale, articles }: {
  categoryId: CategoryId | "news"; locale: Locale; articles: PublicArticleSummary[];
}) {
  const category = categoryId === "news" ? undefined : getCategory(categoryId);
  if (categoryId !== "news" && !category) return null;
  const id = locale === "id";
  const title = category?.name[locale] ?? (id ? "Berita" : "News");
  const description = category?.description[locale] ?? (id
    ? "Berita, ulasan, dan cerita dari seluruh kategori Asakai Media."
    : "News, reviews, and stories from every Asakai Media category.");
  const stories = getCategoryStories(articles, locale, categoryId);
  const [featured, ...remaining] = stories;
  const samples = stories.filter((story) => story.isSample).map(({ title, description, categoryName, href }) => ({ title, description, categoryName, href }));

  return <div className="media-category-page">
    <MediaTopicNav locale={locale} active={categoryId} samples={samples} />
    <div className="container category-content">
      <header className="category-heading">
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
      {featured ? <>
        <article className="category-feature">
          <Link href={featured.href} prefetch={false}>
            <div className="category-feature-image"><StoryImage story={featured} priority sizes="(max-width: 760px) 90vw, 55vw" /></div>
            <div className="category-feature-copy">
              <span className="category-feature-label">{id ? "BERITA PILIHAN" : "FEATURED STORY"}</span>
              <StoryMeta story={featured} locale={locale} />
              <h2>{featured.title}</h2>
              <p>{featured.description}</p>
              <span className="category-read">{id ? "Baca artikel" : "Read story"} <ArrowRight size={16} aria-hidden="true" /></span>
            </div>
          </Link>
        </article>
        {remaining.length > 0 && <section className="category-latest">
          <div className="news-section-heading"><h2 className="news-section-title">{id ? "Artikel lainnya" : "More stories"}</h2></div>
          <div className="news-grid">
            {remaining.map((story) => <StoryCard key={story.href} story={story} locale={locale} />)}
          </div>
        </section>}
      </> : <section className="category-empty">
        <Newspaper size={24} aria-hidden="true" />
        <h2>{id ? "Belum ada artikel" : "No stories yet"}</h2>
        <p>{id ? "Artikel kategori ini akan muncul setelah diterbitkan." : "Stories in this category will appear when published."}</p>
        <Link href={"/" + locale + "/news"} prefetch={false}>{id ? "Lihat semua berita" : "View all news"} <ArrowRight size={15} aria-hidden="true" /></Link>
      </section>}
      <nav className="category-explore" aria-label={id ? "Kategori lainnya" : "Other categories"}>
        <h2 className="news-section-title">{id ? "Jelajahi kategori" : "Explore categories"}</h2>
        <div>{categories.filter((item) => item.id !== categoryId).map((item) =>
          <Link key={item.id} href={"/" + locale + "/" + item.id} prefetch={false}>{item.name[locale]} <ArrowRight size={15} aria-hidden="true" /></Link>
        )}</div>
      </nav>
    </div>
  </div>;
}
