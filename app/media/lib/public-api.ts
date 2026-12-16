import { connection } from "next/server";
import type { PublicArticle, PublicArticleSummary } from "./content";
import type { CategoryId, Locale } from "./site";
import { mediaApiOrigin } from "./config";
import { getSnapshotReader, snapshotEnabled, snapshotSummaries, snapshotSitemapEntries } from "./snapshot-reader";

import { createOriginReader, MediaNotFoundError, MediaUnavailableError } from "./origin-reader";
export { MediaNotFoundError, MediaUnavailableError } from "./origin-reader";
const originReader = createOriginReader();

async function fetchPublic<T>(path: string, revalidate = 300, tag = "asakai-media-public-content"): Promise<T> {
  if (snapshotEnabled()) {
    await connection();
    return originReader.read<T>(new URL(path, mediaApiOrigin), revalidate);
  }
  let response: Response;
  try {
    response = await fetch(new URL(path, mediaApiOrigin), {
      next: { revalidate, tags: [tag] },
      headers: { accept: "application/json" },
    });
  } catch { throw new MediaUnavailableError("Asakai Media is temporarily unavailable"); }
  if (response.status === 404) throw new MediaNotFoundError("Article not found");
  if (response.status >= 500 || response.status === 429) throw new MediaUnavailableError("Asakai Media is temporarily unavailable");
  if (!response.ok) throw new Error("Asakai Media request failed");
  try { return await response.json() as T; }
  catch { throw new MediaUnavailableError("Invalid Asakai Media response"); }
}

export async function getMediaPublicArticles(
  locale: Locale,
  options: { category?: CategoryId; query?: string; limit?: number } = {},
): Promise<PublicArticleSummary[]> {
  const params = new URLSearchParams({ locale });
  if (options.category) params.set("category", options.category);
  if (options.query) params.set("q", options.query);
  if (options.limit) params.set("limit", String(options.limit));
  try {
    const result = await fetchPublic<{ articles: PublicArticleSummary[] }>(
      "/api/v1/public/articles?" + params.toString(), options.query ? 30 : 300,
    );
    return result.articles ?? [];
  } catch (error) {
    if (!(error instanceof MediaUnavailableError) || !snapshotEnabled()) throw error;
    return snapshotSummaries(await getSnapshotReader().load(), locale, options);
  }
}

export async function getMediaPublicArticle(locale: Locale, slug: string) {
  const params = new URLSearchParams({ locale });
  try {
    return await fetchPublic<{
      article: PublicArticle;
      related: PublicArticleSummary[];
      alternates?: Partial<Record<Locale, string>>;
    }>("/api/v1/public/articles/" + encodeURIComponent(slug) + "?" + params.toString());
  } catch (error) {
    if (!(error instanceof MediaUnavailableError) || !snapshotEnabled()) throw error;
    const result = await getSnapshotReader().article(locale, slug);
    // The snapshot covers only 30 days, so a miss cannot establish a 404.
    if (!result) throw error;
    return result;
  }
}

export type MediaSitemapEntry = {
  postId: string; locale: Locale; slug: string; updatedAt: string; categoryKey: CategoryId;
};
export type MediaNewsEntry = { locale: Locale; slug: string; title: string; publishedAt: string };

export async function getMediaSitemapEntries(): Promise<MediaSitemapEntry[]> {
  try {
    const result = await fetchPublic<{ articles: MediaSitemapEntry[] }>(
      "/api/v1/public/sitemap", 300, "asakai-media-public-sitemap",
    );
    return result.articles || [];
  } catch (error) {
    if (!(error instanceof MediaUnavailableError) || !snapshotEnabled()) throw error;
    return snapshotSitemapEntries(await getSnapshotReader().load()) as MediaSitemapEntry[];
  }
}

export async function getMediaNewsEntries(): Promise<MediaNewsEntry[]> {
  try {
    const result = await fetchPublic<{ articles: MediaNewsEntry[] }>(
      "/api/v1/public/news-sitemap", 60, "asakai-media-public-sitemap",
    );
    return result.articles || [];
  } catch (error) {
    if (!(error instanceof MediaUnavailableError) || !snapshotEnabled()) throw error;
    return snapshotSitemapEntries(await getSnapshotReader().load(), true) as MediaNewsEntry[];
  }
}
