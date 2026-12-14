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
  if (category === "news") return { title: locale === "id" ? "Berita & Editorial" : "News & Editorial" };
  const item = getCategory(category);
  return item ? { title: item.name[locale] } : { title: "Not Found" };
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
