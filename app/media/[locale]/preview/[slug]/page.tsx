import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleDetail } from "@media/components/article-detail";
import { getHomepageSample, getHomeStories } from "@media/lib/homepage-samples";
import { getCategory } from "@media/lib/site";
import type { PublicArticle } from "@media/lib/content";

type Params = { locale: string; slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (locale !== "id" && locale !== "en") return { robots: { index: false, follow: false }, alternates: { canonical: null } };
  const sample = getHomepageSample(locale, slug);
  return {
    title: sample?.title ?? "Asakai Media",
    robots: { index: false, follow: false },
    alternates: { canonical: null },
  };
}

export default async function SamplePreview({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;
  if (locale !== "id" && locale !== "en") notFound();
  const sample = getHomepageSample(locale, slug);
  if (!sample) notFound();
  const category = getCategory(sample.categoryId);
  if (!category) notFound();
  const article: PublicArticle = {
    slug, categoryId: sample.categoryId, categoryName: category.name[locale],
    title: sample.title, excerpt: sample.description, featured: false, isSample: true,
    readMinutes: 0, symbol: "", authorName: "", sections: [],
    publishedAt: sample.date,
    featuredImageUrl: "/media-news-samples/" + sample.slug + ".webp",
    featuredImageAlt: sample.title,
    sources: [{ label: "Anime Corner", url: sample.sourceUrl }],
  };
  const related = getHomeStories([], locale, 12)
    .filter(story => story.slug !== slug)
    .sort((a, b) => Number(b.categoryId === sample.categoryId) - Number(a.categoryId === sample.categoryId));
  return <ArticleDetail article={article} related={[]} previewRelated={related} locale={locale} />;
}
