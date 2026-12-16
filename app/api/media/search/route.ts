import { NextResponse } from "next/server";
import { getMediaPublicArticles } from "@media/lib/public-api";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const locale = params.get("locale");
  const query = (params.get("q") ?? "").trim().slice(0, 100);
  if ((locale !== "id" && locale !== "en") || query.length < 2) {
    return NextResponse.json({ items: [] }, { status: 400 });
  }
  try {
    const articles = await getMediaPublicArticles(locale, { query, limit: 20, requireOnline: true });
    const items = articles.filter((article) => !article.isSample).map((article) => ({
      title: article.title,
      categoryName: article.categoryName,
      href: "/media/" + locale + "/article/" + encodeURIComponent(article.slug),
    }));
    return NextResponse.json({ items });
  } catch {
    return NextResponse.json({ items: [] }, { status: 503 });
  }
}
