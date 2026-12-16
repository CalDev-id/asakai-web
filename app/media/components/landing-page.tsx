import Link from "@media/components/media-link";
import { ArrowRight, ArrowUpRight, BookOpen, Clapperboard, Gamepad2, Camera, Landmark, Newspaper, Radio, Search } from "lucide-react";
import { NewsHeroCarousel } from "@media/components/news-hero-carousel";
import { StoryCard, StoryImage, StoryMeta } from "@media/components/news-story";
import { StoryRail } from "@media/components/story-rail";
import { getHomeStories } from "@media/lib/homepage-samples";
import type { PublicArticleSummary } from "@media/lib/content";
import { categories, type Locale } from "@media/lib/site";
import "@media/news-home.css";

const copy = {
  id: {
    title: "Berita Anime & Pop Culture", brand: "ASAKAI MEDIA",
    subtitle: "Anime, manga, gaming, VTuber, dan budaya Jepang",
    latest: "Berita terbaru", all: "Lihat semua", trendingNote: "Pilihan redaksi dan kabar terkini",
    notice: "Kartu Contoh adalah pratinjau desain.", explore: "Jelajahi kategori",
    followNote: "Komunitas Asakai", more: "Berita lainnya", search: "Cari artikel",
    categories: "Kategori Media", empty: "Berita akan tampil setelah artikel diterbitkan.",
  },
  en: {
    title: "Anime & Pop Culture News", brand: "ASAKAI MEDIA",
    subtitle: "Anime, manga, gaming, VTubers, and Japanese culture",
    latest: "Latest news", all: "View all", trendingNote: "Editorial picks and recent stories",
    notice: "Cards marked Sample are design previews.", explore: "Explore categories",
    followNote: "Asakai community", more: "More news", search: "Search articles",
    categories: "Media categories", empty: "Published stories will appear here.",
  },
} as const;

const categoryIcons = { anime: Clapperboard, manga: BookOpen, gaming: Gamepad2, vtuber: Radio, culture: Landmark };

export function LandingPage({ locale, articles }: { locale: Locale; articles: PublicArticleSummary[] }) {
  const t = copy[locale];
  const stories = getHomeStories(articles, locale, 30);
  const featured = stories.slice(0, 4);
  const trending = stories.slice(1, 6);
  const latest = stories.slice(1, 7);
  const more = stories.slice(7, 12);
  const hasSamples = stories.some((story) => story.isSample);
  const rails = categories.map((category) => ({
    ...category,
    stories: stories.filter((story) => story.categoryId === category.id),
  })).filter((category) => category.stories.length >= 2);
  return <div className="media-news-home">
    <header className="container news-masthead">
      <div>
        <p className="news-brand"><span aria-hidden="true" /> {t.brand}</p>
        <h1>{t.title}</h1>
        <p className="news-subtitle">{t.subtitle}</p>
      </div>
      {hasSamples && <p className="news-notice">{t.notice}</p>}
    </header>

    <nav className="media-topic-nav news-topic-nav" aria-label={t.categories}>
      <div className="container media-topic-links">
        <div className="media-topic-items">
          <Link className="news-topic-active" href={"/" + locale + "/news"} prefetch={false}>{locale === "id" ? "Berita" : "News"}</Link>
          {categories.map((category) => <Link key={category.id} href={"/" + locale + "/" + category.id} prefetch={false}>{category.name[locale]}</Link>)}
        </div>
        <Link className="media-topic-search" href={"/" + locale + "/search"} prefetch={false} aria-label={t.search}>
          <Search size={17} aria-hidden="true" />
        </Link>
      </div>
    </nav>

    <div className="container news-content">
      {featured.length > 0 ? <div className="news-top news-columns">
        <NewsHeroCarousel stories={featured} locale={locale} />
        <aside className="news-trending" aria-label="Trending Posts">
          <div className="news-aside-heading"><h2>Trending Posts</h2></div>
          <p className="news-aside-note">{t.trendingNote}</p>
          <ol className="news-trending-list">
            {trending.map((story, index) => <li key={story.href}>
              <Link href={story.href} prefetch={false}>
                <span className="news-rank" aria-hidden="true">{index + 1}</span>
                <div className="news-trending-image"><StoryImage story={story} /></div>
                <div className="news-trending-copy"><h3>{story.title}</h3><StoryMeta story={story} locale={locale} /></div>
              </Link>
            </li>)}
          </ol>
        </aside>
      </div> : <p>{t.empty}</p>}

      <div className="news-body news-columns">
        <section className="news-latest" id="latest">
          <div className="news-section-heading">
            <h2 className="news-section-title">{t.latest}</h2>
            <Link className="news-more" href={"/" + locale + "/news"} prefetch={false}>{t.all}<ArrowRight size={15} /></Link>
          </div>
          <div className="news-grid">
            {latest.map((story) => <StoryCard key={story.href} story={story} locale={locale} />)}
          </div>
          {more.length > 0 && <div className="news-more-list">
            <h3>{t.more}</h3>
            {more.map((story) => <article className="news-list-row" key={story.href}>
              <Link href={story.href} prefetch={false}>
                <div className="news-list-image"><StoryImage story={story} /></div>
                <div><StoryMeta story={story} locale={locale} /><h4>{story.title}</h4></div>
                <ArrowUpRight size={16} className="news-list-arrow" aria-hidden="true" />
              </Link>
            </article>)}
          </div>}
        </section>

        <aside className="news-sidebar">
          <section className="news-side-panel">
            <div className="news-aside-heading"><h2>Explore</h2></div>
            <p className="news-aside-note">{t.explore}</p>
            <div className="news-explore-grid">
              {categories.map((category) => {
                const Icon = categoryIcons[category.id];
                return <Link key={category.id} href={"/" + locale + "/" + category.id} prefetch={false}>
                  <Icon size={16} aria-hidden="true" />{category.name[locale]}
                </Link>;
              })}
              <Link href={"/" + locale + "/news"} prefetch={false}><Newspaper size={16} aria-hidden="true" />{locale === "id" ? "Semua berita" : "All news"}</Link>
            </div>
          </section>
          <section className="news-side-panel">
            <div className="news-aside-heading"><h2>Follow Us</h2></div>
            <p className="news-aside-note">{t.followNote}</p>
            <a className="news-social-link" href="https://www.instagram.com/websekai/" target="_blank" rel="noopener noreferrer">
              <Camera size={18} aria-hidden="true" /><span>Websekai · Instagram</span><ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </section>
        </aside>
      </div>

      {rails.map((category) => <StoryRail key={category.id} stories={category.stories} locale={locale}
        title={category.name[locale]} path={"/" + locale + "/" + category.id} />)}
    </div>
  </div>;
}
