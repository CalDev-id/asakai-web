import { getMediaSitemapEntries } from "@media/lib/public-api";
import { buildMediaSitemap } from "@media/lib/media-sitemap";
import { connection } from "next/server";

export async function GET() {
  await connection();
  try {
    const entries = await getMediaSitemapEntries();
    return new Response(buildMediaSitemap(entries), {
      headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=0, must-revalidate" },
    });
  } catch {
    return new Response(null, { status: 503, headers: { "Cache-Control": "no-store", "Retry-After": "300" } });
  }
}
