import { CategoryPage } from "@media/components/category-page";
import type { PublicArticleSummary } from "@media/lib/content";
import type { Locale } from "@media/lib/site";

export function NewsListing({ locale, articles }: { locale: Locale; articles: PublicArticleSummary[] }) {
  return <CategoryPage categoryId="news" locale={locale} articles={articles} />;
}
