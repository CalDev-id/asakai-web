import type { Metadata } from "next";
import { LandingPage } from "@media/components/landing-page";
import { getMediaPublicArticles } from "@media/lib/public-api";
import type { Locale } from "@media/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const articles = await getMediaPublicArticles(locale);
  const hasRealContent = articles.some((article) => !article.isSample);
  return {
    title: locale === "id" ? "Anime, Manga, Gaming & Budaya Pop Jepang" : "Anime, Manga, Gaming & Japanese Pop Culture",
    description: locale === "id"
      ? "Berita, ulasan, dan perspektif tentang anime, manga, gaming, VTuber, dan budaya pop Jepang."
      : "News, reviews, and perspectives on anime, manga, gaming, VTubers, and Japanese pop culture.",
    alternates: { canonical: "https://asakai.id/media/" + locale },
    robots: hasRealContent ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default async function LocaleHomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const articles = await getMediaPublicArticles(locale);
  return <LandingPage locale={locale} articles={articles} />;
}
