import type { PublicArticle } from "@media/lib/content";
import type { CategoryId, Locale } from "@media/lib/site";
import { mediaApiOrigin } from "@media/lib/config";

async function fetchPublic<T>(path: string): Promise<T> {
  const response = await fetch(new URL(path, mediaApiOrigin), {
    next: { revalidate: 30 },
    headers: { accept: "application/json" },
  });
  if (!response.ok) throw new Error("Konten Asakai Media belum dapat dimuat.");
  return response.json() as Promise<T>;
}

export async function getMediaPublicArticles(
  locale: Locale,
  options: { category?: CategoryId; query?: string } = {},
): Promise<PublicArticle[]> {
  const params = new URLSearchParams({ locale });
  if (options.category) params.set("category", options.category);
  if (options.query) params.set("q", options.query);
  const result = await fetchPublic<{ articles: PublicArticle[] }>("/api/v1/public/articles?" + params.toString());
  return result.articles ?? [];
}

export async function getMediaPublicArticle(locale: Locale, slug: string) {
  const params = new URLSearchParams({ locale });
  return fetchPublic<{
    article: PublicArticle;
    related: PublicArticle[];
    alternates?: Partial<Record<Locale, string>>;
  }>(
    "/api/v1/public/articles/" + encodeURIComponent(slug) + "?" + params.toString(),
  );
}
