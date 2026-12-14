import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleDetail } from "@media/components/article-detail";
import { getMediaPublicArticle } from "@media/lib/public-api";
import type { Locale } from "@media/lib/site";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ locale: Locale; slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  try {
    const { article } = await getMediaPublicArticle(locale, slug);
    const title = article.seoTitle || article.title;
    const description = article.metaDescription || article.excerpt;
    return {
      title,
      description,
      alternates: { canonical: "https://asakai.id/media/" + locale + "/article/" + encodeURIComponent(article.slug) },
      openGraph: {
        title,
        description,
        type: "article",
        images: article.featuredImageUrl ? [{ url: article.featuredImageUrl, alt: article.featuredImageAlt ?? article.title }] : [],
      },
      twitter: { card: article.featuredImageUrl ? "summary_large_image" : "summary", title, description },
      robots: article.isSample ? { index: false, follow: true } : { index: true, follow: true },
    };
  } catch {
    return { title: locale === "id" ? "Artikel tidak ditemukan" : "Article not found" };
  }
}

export default async function ArticlePage({ params }: PageProps) {
  const { locale, slug } = await params;
  try {
    const { article, related } = await getMediaPublicArticle(locale, slug);
    return <ArticleDetail article={article} related={related} locale={locale} />;
  } catch {
    notFound();
  }
}
