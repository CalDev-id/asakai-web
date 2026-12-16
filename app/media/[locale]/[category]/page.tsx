import { withMediaSocialMetadata } from "@media/lib/social-metadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryPage } from "@media/components/category-page";
import { NewsListing } from "@media/components/news-listing";
import { getMediaPublicArticles } from "@media/lib/public-api";
import { getCategory, localizedMediaUrl, mediaLanguageAlternates, type CategoryId, type Locale } from "@media/lib/site";

type PageProps = { params: Promise<{ locale: Locale; category: string }> };

export const revalidate = 30;
export const dynamicParams = true;

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, category } = await params;
  const alternateLocale: Locale = locale === "id" ? "en" : "id";
  const load = (targetLocale: Locale) => category === "news"
    ? getMediaPublicArticles(targetLocale, { limit: 1 })
    : getCategory(category)
      ? getMediaPublicArticles(targetLocale, { category: category as CategoryId, limit: 1 })
      : Promise.resolve([]);
  const [articles, alternateArticles] = await Promise.all([load(locale), load(alternateLocale)]);
  const hasRealContent = articles.some((article) => !article.isSample);
  const hasAlternateContent = alternateArticles.some((article) => !article.isSample);
  const languages = hasRealContent && hasAlternateContent ? mediaLanguageAlternates(category) : undefined;

  if (category === "news") return withMediaSocialMetadata(locale, category, {
    title: locale === "id" ? "Berita Anime & Budaya Pop Jepang" : "Anime News & Japanese Pop Culture",
    description: locale === "id" ? "Ikuti berita anime terbaru, kabar manga, VTuber, gaming, dan perkembangan budaya pop Jepang melalui liputan editorial Asakai Media." : "Follow anime news, manga updates, VTuber stories, gaming coverage, and Japanese pop culture through Asakai Media’s editorial reporting.",
    alternates: { canonical: localizedMediaUrl(locale, "news"), ...(languages ? { languages } : {}) },
    robots: hasRealContent ? { index: true, follow: true } : { index: false, follow: true },
  });
  const item = getCategory(category);
  return item ? withMediaSocialMetadata(locale, category, {
    title: item.seoTitle[locale],
    description: item.description[locale],
    alternates: { canonical: localizedMediaUrl(locale, category), ...(languages ? { languages } : {}) },
    robots: hasRealContent ? { index: true, follow: true } : { index: false, follow: true },
  }) : { title: "Not Found", robots: { index: false, follow: false }, alternates: { canonical: null } };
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
