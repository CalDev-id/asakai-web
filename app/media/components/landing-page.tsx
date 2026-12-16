import Link from "@media/components/media-link";
import Image from "next/image";
import { ArrowRight, Search } from "lucide-react";
import { getHomeStories, type HomeStory } from "@media/lib/homepage-samples";
import type { PublicArticleSummary } from "@media/lib/content";
import { categories, type Locale } from "@media/lib/site";
import "@media/news-home.css";

const copy = {
  id: {
    title: "Berita Anime & Pop Culture",
    subtitle: "Kabar anime, manga, gaming, VTuber, dan budaya Jepang.",
    lead: "Berita utama", highlights: "Sorotan", latest: "Berita terbaru",
    all: "Semua berita", news: "Berita", search: "Cari artikel",
    categories: "Kategori Media", sample: "Contoh",
    notice: "Kartu berlabel Contoh adalah pratinjau desain.",
    empty: "Berita akan tampil setelah artikel diterbitkan.",
    read: "menit baca",
  },
  en: {
    title: "Anime & Pop Culture News",
    subtitle: "Anime, manga, gaming, VTubers, and Japanese culture.",
    lead: "Top story", highlights: "Highlights", latest: "Latest news",
    all: "All news", news: "News", search: "Search articles",
    categories: "Media categories", sample: "Sample",
    notice: "Cards marked Sample are design previews.",
    empty: "Published stories will appear here.",
    read: "min read",
  },
} as const;

function storyDate(story: HomeStory, locale: Locale) {
  if (story.date) {
    return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-GB", {
      day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
    }).format(new Date(story.date + "T00:00:00Z"));
  }
  return story.readMinutes ? story.readMinutes + " " + copy[locale].read : "";
}

function StoryImage({ story, priority = false }: { story: HomeStory; priority?: boolean }) {
  return story.image ? (
    <Image src={story.image} alt={story.imageAlt} width={1200} height={675}
      sizes={priority ? "(max-width: 800px) 90vw, 740px" : "(max-width: 600px) 45vw, (max-width: 900px) 30vw, 260px"}
      priority={priority} unoptimized={story.isSample} />
  ) : <span className="news-image-fallback" aria-hidden="true">{story.categoryName}</span>;
}

function StoryMeta({ story, locale }: { story: HomeStory; locale: Locale }) {
  return <div className="news-meta">
    <span className="news-category">{story.categoryName}</span>
    {story.isSample && <span className="news-sample-label">{copy[locale].sample}</span>}
    {storyDate(story, locale) && <span className="news-date">{storyDate(story, locale)}</span>}
  </div>;
}

export function LandingPage({ locale, articles }: { locale: Locale; articles: PublicArticleSummary[] }) {
  const t = copy[locale];
  const stories = getHomeStories(articles, locale);
  const [lead, ...rest] = stories;
  const highlights = rest.slice(0, 3);
  const latest = rest.slice(3);
  const hasSamples = stories.some((story) => story.isSample);

  return (
    <div className="media-news-home">
      <header className="container news-masthead">
        <div>
          <p className="news-brand"><span aria-hidden="true" /> ASAKAI MEDIA</p>
          <h1>{t.title}</h1>
          <p className="news-subtitle">{t.subtitle}</p>
        </div>
        {hasSamples && <p className="news-notice">{t.notice}</p>}
      </header>

      <nav className="media-topic-nav news-topic-nav" id="media-topics" aria-label={t.categories}>
        <div className="container media-topic-links">
          <div className="media-topic-items">
            <Link className="news-topic-active" href={"/" + locale + "/news"} prefetch={false}>{t.news}</Link>
            {categories.map((category) => (
              <Link key={category.id} href={"/" + locale + "/" + category.id} prefetch={false}>{category.name[locale]}</Link>
            ))}
          </div>
          <Link className="media-topic-search" href={"/" + locale + "/search"} prefetch={false} aria-label={t.search}><Search size={17} aria-hidden="true" /></Link>
        </div>
      </nav>

      <div className="container news-content">
        {lead ? (
          <section className="news-top" aria-label={t.lead}>
            <article className="news-lead">
              <Link href={lead.href} prefetch={false} className="news-lead-link">
                <div className="news-lead-image"><StoryImage story={lead} priority /></div>
                <div className="news-lead-shade" aria-hidden="true" />
                <div className="news-lead-copy">
                  <StoryMeta story={lead} locale={locale} />
                  <h2>{lead.title}</h2>
                  <p>{lead.description}</p>
                </div>
              </Link>
            </article>
            {highlights.length > 0 && <aside className="news-highlights" aria-label={t.highlights}>
              <h2 className="news-section-title">{t.highlights}</h2>
              <div className="news-highlight-list">
                {highlights.map((story) => (
                  <article className="news-highlight" key={story.href}>
                    <Link href={story.href} prefetch={false}>
                      <div className="news-highlight-image"><StoryImage story={story} /></div>
                      <div className="news-highlight-copy">
                        <StoryMeta story={story} locale={locale} />
                        <h3>{story.title}</h3>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </aside>}
          </section>
        ) : <p className="news-empty">{t.empty}</p>}

        {latest.length > 0 && <section className="news-latest" id="latest">
          <div className="news-section-heading">
            <h2 className="news-section-title">{t.latest}</h2>
            <Link className="news-more" href={"/" + locale + "/news"} prefetch={false}>{t.all}<ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="news-grid">
            {latest.map((story) => (
              <article className="news-card" key={story.href}>
                <Link href={story.href} prefetch={false}>
                  <div className="news-card-image"><StoryImage story={story} /></div>
                  <StoryMeta story={story} locale={locale} />
                  <h3>{story.title}</h3>
                </Link>
              </article>
            ))}
          </div>
        </section>}
      </div>
    </div>
  );
}
