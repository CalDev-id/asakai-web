import type { PublicArticle, PublicArticleSummary } from "@media/lib/content";
import type { CategoryId, Locale } from "@media/lib/site";
import { mediaApiOrigin } from "@media/lib/config";

async function fetchPublic<T>(path: string, revalidate = 300): Promise<T> {
  const response = await fetch(new URL(path, mediaApiOrigin), {
    next: { revalidate, tags: ["asakai-media-public-content"] },
    headers: { accept: "application/json" },
  });
  if (!response.ok) throw new Error("Konten Asakai Media belum dapat dimuat.");
  return response.json() as Promise<T>;
}

export async function getMediaPublicArticles(
  locale: Locale,
  options: { category?: CategoryId; query?: string; limit?: number } = {},
): Promise<PublicArticleSummary[]> {
  const params = new URLSearchParams({ locale });
  if (options.category) params.set("category", options.category);
  if (options.query) params.set("q", options.query);
  if (options.limit) params.set("limit", String(options.limit));
  const result = await fetchPublic<{ articles: PublicArticleSummary[] }>(
    "/api/v1/public/articles?" + params.toString(),
    options.query ? 30 : 300,
  );
  return result.articles ?? [];
}

export async function getMediaPublicArticle(locale: Locale, slug: string) {
  const params = new URLSearchParams({ locale });
  return fetchPublic<{
    article: PublicArticle;
    related: PublicArticleSummary[];
    alternates?: Partial<Record<Locale, string>>;
  }>(
    "/api/v1/public/articles/" + encodeURIComponent(slug) + "?" + params.toString(),
  );
}
