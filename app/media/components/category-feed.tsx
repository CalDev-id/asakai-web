import { ArrowRight, BookOpen, Clapperboard, Gamepad2, Landmark, Newspaper, Radio } from "lucide-react";
import Link from "@media/components/media-link";
import { MediaTopicNav } from "@media/components/media-topic-nav";
import { StoryCard, StoryImage, StoryMeta } from "@media/components/news-story";
import type { HomeStory } from "@media/lib/homepage-samples";
import { categories, type CategoryId, type Locale } from "@media/lib/site";
import "@media/category-feed.css";

const categoryIcons = { anime: Clapperboard, manga: BookOpen, gaming: Gamepad2, vtuber: Radio, culture: Landmark };

export function CategoryFeed({ categoryId, title, locale, stories }: {
  categoryId: CategoryId; title: string; locale: Locale; stories: HomeStory[];
}) {
  const id = locale === "id";
  const [featured, ...latest] = stories;
  const samples = stories.filter(story => story.isSample).map(({ title, description, categoryName, href }) => ({
    title, description, categoryName, href,
  }));

  return <div className="media-category-page category-feed">
    <h1 className="category-sr-title">{title}</h1>
    <MediaTopicNav locale={locale} active={categoryId} samples={samples} />
    <div className="container category-feed-content">
      {featured ? <article className="category-spotlight">
        <Link href={featured.href} prefetch={false}>
          <div className="category-spotlight-image">
            <StoryImage story={featured} priority sizes="(max-width: 760px) 90vw, 55vw" />
          </div>
          <div className="category-spotlight-copy">
            <span className="category-spotlight-label">{id ? "Sorotan" : "Spotlight"}</span>
            <StoryMeta story={featured} locale={locale} />
            <h2>{featured.title}</h2>
            <p>{featured.description}</p>
            <span className="category-spotlight-read">{id ? "Baca artikel" : "Read story"} <ArrowRight size={16} aria-hidden="true" /></span>
          </div>
        </Link>
      </article> : <section className="category-empty">
        <Newspaper size={24} aria-hidden="true" />
        <h2>{id ? "Belum ada artikel" : "No stories yet"}</h2>
        <p>{id ? "Artikel kategori ini akan muncul setelah diterbitkan." : "Stories in this category will appear when published."}</p>
        <Link href={"/" + locale + "/news"} prefetch={false}>{id ? "Lihat semua berita" : "View all news"} <ArrowRight size={15} aria-hidden="true" /></Link>
      </section>}

      {latest.length > 0 && <section className="category-feed-latest">
        <h2 className="news-section-title">{(id ? "Terbaru di " : "Latest in ") + title}</h2>
        <div className="category-story-grid">
          {latest.map(story => <StoryCard key={story.href} story={story} locale={locale} />)}
        </div>
      </section>}

      <nav className="category-feed-explore" aria-label={id ? "Kategori lainnya" : "Other categories"}>
        <h2>{id ? "Kategori lainnya" : "Explore categories"}</h2>
        <div>
          {categories.filter(item => item.id !== categoryId).map(item => {
            const Icon = categoryIcons[item.id];
            return <Link key={item.id} href={"/" + locale + "/" + item.id} prefetch={false}>
              <Icon size={16} aria-hidden="true" />{item.name[locale]}
            </Link>;
          })}
          <Link href={"/" + locale + "/news"} prefetch={false}><Newspaper size={16} aria-hidden="true" />{id ? "Semua berita" : "All news"}</Link>
        </div>
      </nav>
    </div>
  </div>;
}
