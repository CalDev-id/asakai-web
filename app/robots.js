export const dynamic = "force-static";

const BASE = "https://asakai.id";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      disallow: ["/media/api/"],
    },
    sitemap: [BASE + "/sitemap.xml", BASE + "/media-sitemap.xml", BASE + "/news-sitemap.xml"],
    host: BASE,
  };
}
