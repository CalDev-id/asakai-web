import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articleStructuredData, serializeArticleSchema } from "@media/lib/article-schema";
import { serializeBreadcrumb } from "../../../../breadcrumb-schema";
import { ArticleDetail } from "@media/components/article-detail";
import { getMediaPublicArticle, MediaNotFoundError } from "@media/lib/public-api";
import { localizedMediaUrl, type Locale } from "@media/lib/site";

export const revalidate = 300;
export const dynamicParams = true;

export function generateStaticParams() {
  return [];
}

type PageProps = { params: Promise<{ locale: Locale; slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  try {
    const { article, alternates: articleAlternates } = await getMediaPublicArticle(locale, slug);
    const title = article.seoTitle || article.title;
    const description = article.metaDescription || article.excerpt;
    return {
      title,
      description,
      alternates: {
        canonical: localizedMediaUrl(locale, "article/" + article.slug),
        ...(articleAlternates && Object.keys(articleAlternates).length > 1
          ? { languages: { ...articleAlternates, "x-default": articleAlternates.en ?? articleAlternates.id } }
          : {}),
      },
      openGraph: {
        title,
        description,
        type: "article",
        url: localizedMediaUrl(locale, "article/" + article.slug),
        publishedTime: article.publishedAt,
        modifiedTime: article.updatedAt,
        authors: article.authorName ? [article.authorName] : [],
        images: article.featuredImageUrl ? [{ url: article.featuredImageUrl, alt: article.featuredImageAlt ?? article.title }] : [],
      },
      twitter: { card: article.featuredImageUrl ? "summary_large_image" : "summary", title, description, images: article.featuredImageUrl ? [article.featuredImageUrl] : [] },
      robots: article.isSample ? { index: false, follow: true } : { index: true, follow: true },
    };
  } catch (error) {
    if (error instanceof MediaNotFoundError) return { title: locale === "id" ? "Artikel tidak ditemukan" : "Article not found" };
    throw error;
  }
}

export default async function ArticlePage({ params }: PageProps) {
  const { locale, slug } = await params;
  try {
    const { article, related } = await getMediaPublicArticle(locale, slug);
    const schema = articleStructuredData(article, locale, localizedMediaUrl(locale, "article/" + article.slug));
    return <>
      {schema && <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeArticleSchema(schema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeBreadcrumb([
          { name: "Asakai Media", url: localizedMediaUrl(locale) },
          { name: article.categoryName, url: localizedMediaUrl(locale, article.categoryId) },
          { name: article.title, url: localizedMediaUrl(locale, "article/" + article.slug) },
        ]) }} />
      </>}
      <ArticleDetail article={article} related={related} locale={locale} />
    </>;
  } catch (error) {
    if (error instanceof MediaNotFoundError) notFound();
    throw error;
  }
}
