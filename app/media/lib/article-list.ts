export type ArticleTranslation = { locale: string; slug: string; status: string };
export type ArticleListRow = {
  id: string;
  categoryName: string;
  categoryKey: string;
  idTitle: string;
  idSlug: string;
  idStatus: string | null;
  enStatus: string | null;
  publishedAt: string | null;
  updatedAt: string;
  featuredImageUrl?: string | null;
  translations: ArticleTranslation[];
};
export type ArticleListPage = {
  articles: ArticleListRow[];
  total: number;
  page: number;
  pageSize: number;
};

export function normalizeArticlePath(path: string): string | null {
  const match = /^\/media\/(id|en)\/article\/([^/?#]+)\/?$/.exec(path);
  if (!match) return null;
  try { return "/media/" + match[1] + "/article/" + decodeURIComponent(match[2]); }
  catch { return null; }
}

export function articleViews(article: ArticleListRow, counts: Record<string, number>): number {
  const paths = new Set(article.translations.filter(t => t.status === "PUBLISHED")
    .map(t => normalizeArticlePath("/media/" + t.locale + "/article/" + encodeURIComponent(t.slug)))
    .filter((path): path is string => path !== null));
  return [...paths].reduce((sum, path) => sum + (counts[path] || 0), 0);
}

export function aggregateArticleViews(rows: { path: string; views: number }[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const row of rows) {
    const path = normalizeArticlePath(row.path);
    if (path && Number.isFinite(row.views) && row.views >= 0) counts[path] = (counts[path] || 0) + row.views;
  }
  return counts;
}
