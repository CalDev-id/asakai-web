import { mediaServerFetch } from "@media/lib/server-api";
import { analyticsConfigured, getArticleViews } from "@media/lib/ga4-report";
import { articleViews, type ArticleListPage, type ArticleListRow } from "@media/lib/article-list";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;
const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" };

async function loadPage(params: URLSearchParams): Promise<ArticleListPage> {
  const response = await mediaServerFetch("/api/v1/admin/articles?" + params.toString());
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Response(JSON.stringify({ error: body?.error || "Daftar artikel tidak dapat dimuat." }), { status: response.status, headers: { ...headers, "Content-Type": "application/json" } });
  }
  const data = await response.json() as ArticleListPage;
  if (!Number.isInteger(data.total) || !Array.isArray(data.articles)) throw new Error("Invalid article list response");
  return data;
}

export async function GET(request: Request) {
  try {
    const session = await mediaServerFetch("/api/v1/admin/me");
    if (!session.ok) return Response.json({ error: "Sesi login tidak tersedia." }, { status: session.status, headers });
    const { user } = await session.json() as { user?: { role?: string } };
    if (user?.role !== "SUPER_ADMIN" && user?.role !== "ADMIN") return Response.json({ error: "Akses ditolak." }, { status: 403, headers });
    const params = new URL(request.url).searchParams;
    const pageSize = [10, 25, 50, 100].includes(Number(params.get("pageSize"))) ? Number(params.get("pageSize")) : 10;
    const requestedPage = Math.max(1, Math.min(100000, Math.floor(Number(params.get("page")) || 1)));
    const sort = params.get("sort") || "newest";
    const filters = new URLSearchParams();
    for (const key of ["q", "category", "from", "to"]) {
      const value = params.get(key);
      if (value) filters.set(key, value);
    }
    filters.set("sort", sort === "oldest" ? "oldest" : "newest");
    const countsPromise = user.role === "SUPER_ADMIN" && analyticsConfigured()
      ? getArticleViews().catch(() => null) : Promise.resolve(null);
    const byViews = sort === "views";
    let data: ArticleListPage;
    let counts: Record<string, number> | null;
    if (byViews) {
      counts = await countsPromise;
      if (!counts) return Response.json({ error: "Data tayangan belum tersedia." }, { status: 503, headers });
      // Sort the entire filtered result, never just the current page.
      filters.set("pageSize", "100");
      filters.set("page", "1");
      const first = await loadPage(filters);
      const all: ArticleListRow[] = [...first.articles];
      const pages = Math.ceil(first.total / 100);
      for (let start = 2; start <= pages; start += 5) {
        const batch = await Promise.all(Array.from({ length: Math.min(5, pages - start + 1) }, (_, i) => {
          const query = new URLSearchParams(filters);
          query.set("page", String(start + i));
          return loadPage(query);
        }));
        for (const result of batch) all.push(...result.articles);
      }
      const unique = [...new Map(all.map(row => [row.id, row])).values()];
      unique.sort((a, b) => articleViews(b, counts!) - articleViews(a, counts!));
      const page = Math.min(requestedPage, Math.max(1, Math.ceil(unique.length / pageSize)));
      data = { articles: unique.slice((page - 1) * pageSize, page * pageSize), total: unique.length, page, pageSize };
    } else {
      filters.set("pageSize", String(pageSize));
      filters.set("page", String(requestedPage));
      [data, counts] = await Promise.all([loadPage(filters), countsPromise]);
    }
    return Response.json({ ...data, viewsAvailable: counts !== null, articles: data.articles.map(article => ({
      ...article, views: counts === null ? null : articleViews(article, counts),
    })) }, { headers });
  } catch (error) {
    if (error instanceof Response) return error;
    return Response.json({ error: "Daftar artikel belum dapat dimuat." }, { status: 503, headers });
  }
}
