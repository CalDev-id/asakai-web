import { withMediaSocialMetadata } from "@media/lib/social-metadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@media/components/landing-page";
import { getMediaPublicArticles } from "@media/lib/public-api";
import { localizedMediaUrl, mediaLanguageAlternates, type Locale } from "@media/lib/site";

export const revalidate = 30;

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "id" && locale !== "en") notFound();
  const alternateLocale: Locale = locale === "id" ? "en" : "id";
  const [articles, alternateArticles] = await Promise.all([
    getMediaPublicArticles(locale, { limit: 1 }),
    getMediaPublicArticles(alternateLocale, { limit: 1 }),
  ]);
  const hasRealContent = articles.some((article) => !article.isSample);
  const hasAlternateContent = alternateArticles.some((article) => !article.isSample);
  return withMediaSocialMetadata(locale, "", {
    title: locale === "id" ? "Anime, Manga, Gaming & Budaya Pop Jepang" : "Anime, Manga, Gaming & Japanese Pop Culture",
    description: locale === "id"
      ? "Berita, ulasan, dan perspektif tentang anime, manga, gaming, VTuber, dan budaya pop Jepang."
      : "News, reviews, and perspectives on anime, manga, gaming, VTubers, and Japanese pop culture.",
    alternates: {
      canonical: localizedMediaUrl(locale),
      ...(hasRealContent && hasAlternateContent ? { languages: mediaLanguageAlternates() } : {}),
    },
    robots: hasRealContent ? { index: true, follow: true } : { index: false, follow: true },
  });
}

export default async function LocaleHomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  if (locale !== "id" && locale !== "en") notFound();
  const articles = await getMediaPublicArticles(locale, { limit: 30 });
  return <LandingPage locale={locale} articles={articles} />;
}
