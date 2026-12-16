import { ArrowRight, BookOpen, Clapperboard, Gamepad2, Landmark, Newspaper, Radio } from "lucide-react";
import Link from "@media/components/media-link";
import { MediaTopicNav } from "@media/components/media-topic-nav";
import { NewsHeroCarousel } from "@media/components/news-hero-carousel";
import { StoryCard, StoryImage, StoryMeta } from "@media/components/news-story";
import { getCategoryStories } from "@media/lib/homepage-samples";
import type { PublicArticleSummary } from "@media/lib/content";
import { categories, getCategory, type CategoryId, type Locale } from "@media/lib/site";
import { CategoryFeed } from "@media/components/category-feed";
import "@media/news-home.css";

const categoryIcons = { anime: Clapperboard, manga: BookOpen, gaming: Gamepad2, vtuber: Radio, culture: Landmark };

type CategoryPageProps = {
  categoryId: CategoryId | "news"; locale: Locale; articles: PublicArticleSummary[];
};

export function CategoryPage(props: CategoryPageProps) {
  if (props.categoryId !== "news") {
    const category = getCategory(props.categoryId);
    if (!category) return null;
    return <CategoryFeed categoryId={props.categoryId} title={category.name[props.locale]}
      locale={props.locale} stories={getCategoryStories(props.articles, props.locale, props.categoryId)} />;
  }
  return <NewsIndex {...props} />;
}

function NewsIndex({ categoryId, locale, articles }: CategoryPageProps) {
  const category = categoryId === "news" ? undefined : getCategory(categoryId);
  if (categoryId !== "news" && !category) return null;
  const id = locale === "id";
  const title = category?.name[locale] ?? (id ? "Berita" : "News");
  const stories = getCategoryStories(articles, locale, categoryId);
  const featured = stories.slice(0, 4);
  const more = stories.slice(1, 6);
  const latest = stories.slice(1);
  const samples = stories.filter(story => story.isSample).map(({ title, description, categoryName, href }) => ({
    title, description, categoryName, href,
  }));

  return <div className="media-category-page">
    <h1 className="category-sr-title">{title}</h1>
    <MediaTopicNav locale={locale} active={categoryId} samples={samples} />
    <div className="container news-content">
      {featured.length > 0 ? <div className={"news-top news-columns" + (!more.length ? " category-single-top" : "")}>
        <NewsHeroCarousel stories={featured} locale={locale} />
        {more.length > 0 && <aside className="news-trending" aria-label={id ? "Artikel lainnya" : "More stories"}>
          <div className="news-aside-heading"><h2>{id ? "Artikel lainnya" : "More stories"}</h2></div>
          <ul className="news-trending-list">
            {more.map(story => <li key={story.href}>
              <Link href={story.href} prefetch={false}>
                <div className="news-trending-image"><StoryImage story={story} /></div>
                <div className="news-trending-copy"><h3>{story.title}</h3><StoryMeta story={story} locale={locale} /></div>
              </Link>
            </li>)}
          </ul>
        </aside>}
      </div> : <section className="category-empty">
        <Newspaper size={24} aria-hidden="true" />
        <h2>{id ? "Belum ada artikel" : "No stories yet"}</h2>
        <p>{id ? "Artikel kategori ini akan muncul setelah diterbitkan." : "Stories in this category will appear when published."}</p>
        <Link href={"/" + locale + "/news"} prefetch={false}>{id ? "Lihat semua berita" : "View all news"} <ArrowRight size={15} aria-hidden="true" /></Link>
      </section>}

      <div className={"news-body news-columns" + (!latest.length ? " category-single-top" : "")}>
        {latest.length > 0 && <section className="news-latest">
            <div className="news-section-heading">
              <h2 className="news-section-title">{categoryId === "news"
                ? (id ? "Berita terbaru" : "Latest news")
                : (id ? "Terbaru di " : "Latest in ") + title}</h2>
            </div>
            <div className="news-grid">
              {latest.map(story => <StoryCard key={story.href} story={story} locale={locale} />)}
            </div>
        </section>}
        <aside className="news-sidebar">
          <section className="news-side-panel">
            <div className="news-aside-heading"><h2>{id ? "Jelajahi" : "Explore"}</h2></div>
            <p className="news-aside-note">{id ? "Jelajahi kategori" : "Explore categories"}</p>
            <nav className="news-explore-grid" aria-label={id ? "Kategori lainnya" : "Other categories"}>
              {categories.filter(item => item.id !== categoryId).map(item => {
                const Icon = categoryIcons[item.id];
                return <Link key={item.id} href={"/" + locale + "/" + item.id} prefetch={false}>
                  <Icon size={16} aria-hidden="true" />{item.name[locale]}
                </Link>;
              })}
              {categoryId !== "news" && <Link href={"/" + locale + "/news"} prefetch={false}>
                <Newspaper size={16} aria-hidden="true" />{id ? "Semua berita" : "All news"}
              </Link>}
            </nav>
          </section>
        </aside>
      </div>
    </div>
  </div>;
}
