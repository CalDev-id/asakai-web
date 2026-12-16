import type { PublicArticle, PublicArticleSummary } from "./content";
import type { CategoryId, Locale } from "./site";
import { mediaApiOrigin } from "./config";
import { offlineArticle, offlineNews } from "./offline-news";
import { createOriginHealth } from "./origin-health";

export class MediaNotFoundError extends Error {}
export class MediaUnavailableError extends Error {}

// Briefly avoid retrying an unavailable NUC on every request.
let unavailableUntil = 0;
const originHealth = createOriginHealth(mediaApiOrigin);

async function ensureOriginOnline() {
  if (!await originHealth()) throw new MediaUnavailableError("Asakai Media is temporarily unavailable");
}

async function fetchPublic<T>(path: string, revalidate = 300, tag = "asakai-media-public-content"): Promise<T> {
  if (Date.now() < unavailableUntil) throw new MediaUnavailableError("Asakai Media is temporarily unavailable");
  let response: Response;
  try {
    response = await fetch(new URL(path, mediaApiOrigin), {
      next: { revalidate, tags: [tag] },
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(3000),
    });
  } catch {
    unavailableUntil = Date.now() + 5000;
    throw new MediaUnavailableError("Asakai Media is temporarily unavailable");
  }
  if (response.status === 404) throw new MediaNotFoundError("Article not found");
  if (response.status >= 500 || response.status === 429) {
    unavailableUntil = Date.now() + 5000;
    throw new MediaUnavailableError("Asakai Media is temporarily unavailable");
  }
  if (!response.ok) throw new Error("Asakai Media request failed");
  try { return await response.json() as T; }
  catch {
    unavailableUntil = Date.now() + 5000;
    throw new MediaUnavailableError("Invalid Asakai Media response");
  }
}

export async function getMediaPublicArticles(
  locale: Locale, options: { category?: CategoryId; query?: string; limit?: number; requireOnline?: boolean } = {},
): Promise<PublicArticleSummary[]> {
  const params = new URLSearchParams({ locale });
  if (options.category) params.set("category", options.category);
  if (options.query) params.set("q", options.query);
  if (options.limit) params.set("limit", String(options.limit));
  try {
    await ensureOriginOnline();
    const result = await fetchPublic<{ articles: PublicArticleSummary[] }>(
      "/api/v1/public/articles?" + params.toString(), options.query ? 30 : 300,
    );
    return result.articles ?? [];
  } catch (error) {
    if (!(error instanceof MediaUnavailableError) || options.requireOnline) throw error;
    return offlineNews(locale, options);
  }
}

export async function getMediaPublicArticle(locale: Locale, slug: string) {
  const params = new URLSearchParams({ locale });
  try {
    await ensureOriginOnline();
    return await fetchPublic<{ article: PublicArticle; related: PublicArticleSummary[]; alternates?: Partial<Record<Locale, string>> }>(
      "/api/v1/public/articles/" + encodeURIComponent(slug) + "?" + params.toString(),
    );
  } catch (error) {
    if (!(error instanceof MediaUnavailableError)) throw error;
    const sample = offlineArticle(locale, slug);
    if (!sample) throw error;
    return sample;
  }
}

export type MediaSitemapEntry = {
  postId: string; locale: Locale; slug: string; updatedAt: string; categoryKey: CategoryId;
};
export type MediaNewsEntry = { locale: Locale; slug: string; title: string; publishedAt: string };

export async function getMediaSitemapEntries(): Promise<MediaSitemapEntry[]> {
  const result = await fetchPublic<{ articles: MediaSitemapEntry[] }>(
    "/api/v1/public/sitemap", 300, "asakai-media-public-sitemap",
  );
  return result.articles ?? [];
}

export async function getMediaNewsEntries(): Promise<MediaNewsEntry[]> {
  const result = await fetchPublic<{ articles: MediaNewsEntry[] }>(
    "/api/v1/public/news-sitemap", 60, "asakai-media-public-sitemap",
  );
  return result.articles ?? [];
}
