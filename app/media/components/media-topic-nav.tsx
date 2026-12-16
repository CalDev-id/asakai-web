import Link from "@media/components/media-link";
import { MediaInlineSearch } from "@media/components/media-inline-search";
import type { HomeStory } from "@media/lib/homepage-samples";
import { categories, type CategoryId, type Locale } from "@media/lib/site";

type SearchSample = Pick<HomeStory, "title" | "description" | "categoryName" | "href">;

export function MediaTopicNav({ locale, active, samples }: {
  locale: Locale; active: CategoryId | "news" | "home"; samples: SearchSample[];
}) {
  return <nav className="media-topic-nav news-topic-nav" aria-label={locale === "id" ? "Kategori Media" : "Media categories"}>
    <div className="container media-topic-links">
      <div className="media-topic-items">
        <Link className={active === "home" || active === "news" ? "news-topic-active" : undefined}
          aria-current={active === "home" ? "page" : active === "news" ? "location" : undefined}
          href={"/" + locale} prefetch={false}>{locale === "id" ? "Berita" : "News"}</Link>
        {categories.map((category) => <Link key={category.id}
          className={active === category.id ? "news-topic-active" : undefined}
          aria-current={active === category.id ? "page" : undefined}
          href={"/" + locale + "/" + category.id} prefetch={false}>{category.name[locale]}</Link>)}
      </div>
      <MediaInlineSearch locale={locale} samples={samples} />
    </div>
  </nav>;
}
