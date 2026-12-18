import { SafeArticleImage } from "@media/components/safe-article-image";
import Link from "@media/components/media-link";
import type { HomeStory } from "@media/lib/homepage-samples";
import type { Locale } from "@media/lib/site";

export function storyDate(story: HomeStory, locale: Locale) {
  if (story.date) {
    return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-GB", {
      day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
    }).format(new Date(story.date + "T00:00:00Z"));
  }
  return story.readMinutes ? story.readMinutes + (locale === "id" ? " menit baca" : " min read") : "";
}

export function StoryImage({ story, priority = false, sizes = "260px" }: {
  story: HomeStory; priority?: boolean; sizes?: string;
}) {
  return story.image ? (
    <SafeArticleImage src={story.image} alt="" width={1200} height={675} sizes={sizes}
      priority={priority} unoptimized={story.isSample || story.image.startsWith("https://")} />
  ) : <span className="news-image-fallback" aria-hidden="true">{story.categoryName}</span>;
}

export function StoryMeta({ story, locale }: { story: HomeStory; locale: Locale }) {
  const date = storyDate(story, locale);
  return <div className="news-meta">
    <span className="news-category">{story.categoryName}</span>
    {date && <span className="news-date">{date}</span>}
  </div>;
}

export function StoryCard({ story, locale, compact = false }: {
  story: HomeStory; locale: Locale; compact?: boolean;
}) {
  const date = storyDate(story, locale);
  return <article className={compact ? "news-card news-card-compact" : "news-card"}>
    <Link href={story.href} prefetch={false}>
      <div className="news-card-image"><StoryImage story={story} /></div>
      <div className="news-card-copy">
        <span className="news-card-tag">{story.categoryName}</span>
        <h3>{story.title}</h3>
        {!compact && <p>{story.description}</p>}
        {(date || story.authorName) && <div className="news-card-byline">
          {date && <span>{date}</span>}
          {date && story.authorName && <span aria-hidden="true">·</span>}
          {story.authorName && <strong>{story.authorName}</strong>}
        </div>}
      </div>
    </Link>
  </article>;
}
