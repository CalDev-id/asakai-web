import type { PublicArticle } from "./content";
import type { Locale } from "./site";
import { mediaOrganizationId } from "../../entity-schema.js";

const origin = "https://asakai.id";

function validDate(value?: string) {
  return value && Number.isFinite(Date.parse(value)) ? new Date(value).toISOString() : undefined;
}

export function articleStructuredData(article: PublicArticle, locale: Locale, canonical: string) {
  if (article.isSample) return null;
  const published = validDate(article.publishedAt);
  const modified = validDate(article.updatedAt);
  let image: string | undefined;
  if (article.featuredImageUrl) {
    try {
      const url = new URL(article.featuredImageUrl, origin);
      if (url.protocol === "https:" && url.origin === origin) image = url.href;
    } catch { /* Omit invalid image URLs. */ }
  }
  return {
    "@context": "https://schema.org",
    "@type": article.isNews === true ? "NewsArticle" : "Article",
    "@id": canonical + "#article",
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    headline: article.title,
    description: article.excerpt,
    inLanguage: locale,
    articleSection: article.categoryName,
    ...(image ? { image: [image] } : {}),
    ...(published ? { datePublished: published } : {}),
    ...(modified && (!published || modified >= published) ? { dateModified: modified } : {}),
    ...(article.authorName.trim() ? { author: { "@type": "Person", name: article.authorName } } : {}),
    publisher: { "@id": mediaOrganizationId },
  };
}

export function serializeArticleSchema(data: NonNullable<ReturnType<typeof articleStructuredData>>) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
