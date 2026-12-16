import { getMediaNewsEntries } from "@media/lib/public-api";
import { buildNewsSitemap } from "@media/lib/news-sitemap";

export const revalidate = 60;

export async function GET() {
  try {
    const articles = await getMediaNewsEntries();
    return new Response(buildNewsSitemap(articles), {
      headers: { "Content-Type": "application/xml; charset=utf-8" },
    });
  } catch {
    return new Response(null, { status: 503, headers: { "Cache-Control": "no-store", "Retry-After": "60" } });
  }
}
