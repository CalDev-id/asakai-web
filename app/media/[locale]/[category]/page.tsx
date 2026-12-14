import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryPage } from "@media/components/category-page";
import { NewsListing } from "@media/components/news-listing";
import { getMediaPublicArticles } from "@media/lib/public-api";
import { getCategory, type CategoryId, type Locale } from "@media/lib/site";

type PageProps = { params: Promise<{ locale: Locale; category: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, category } = await params;
  const articles = category === "news"
    ? await getMediaPublicArticles(locale)
    : getCategory(category)
      ? await getMediaPublicArticles(locale, { category: category as CategoryId })
      : [];
  const hasRealContent = articles.some((article) => !article.isSample);

  if (category === "news") return {
    title: locale === "id" ? "Berita & Editorial" : "News & Editorial",
    description: locale === "id" ? "Berita dan cerita terbaru dari Asakai Media." : "The latest news and stories from Asakai Media.",
    alternates: { canonical: "https://asakai.id/media/" + locale + "/news" },
    robots: hasRealContent ? { index: true, follow: true } : { index: false, follow: true },
  };
  const item = getCategory(category);
  return item ? {
    title: item.name[locale],
    description: item.description[locale],
    alternates: { canonical: "https://asakai.id/media/" + locale + "/" + category },
    robots: hasRealContent ? { index: true, follow: true } : { index: false, follow: true },
  } : { title: "Not Found", robots: { index: false, follow: false } };
}

export default async function CategoryRoute({ params }: PageProps) {
  const { locale, category } = await params;
  if (category === "news") {
    const articles = await getMediaPublicArticles(locale);
    return <NewsListing locale={locale} articles={articles} />;
  }
  const item = getCategory(category);
  if (!item) notFound();
  const articles = await getMediaPublicArticles(locale, { category: category as CategoryId });
  return <CategoryPage categoryId={category as CategoryId} locale={locale} articles={articles} />;
}
