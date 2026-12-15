import { mediaApiOrigin } from "@media/lib/config";
import { buildNewsSitemap } from "@media/lib/news-sitemap";

export const dynamic = "force-static";
export const revalidate = 300;

export async function GET() {
  const response = await fetch(new URL("/api/v1/public/news-sitemap", mediaApiOrigin), {
    next: { revalidate: 300, tags: ["asakai-media-public-sitemap"] },
    headers: { accept: "application/json" },
  });
  if (!response.ok) throw new Error("News sitemap source unavailable");
  const { articles } = await response.json();
  return new Response(buildNewsSitemap(articles), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
