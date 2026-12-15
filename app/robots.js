export const dynamic = "force-static";

const BASE = "https://asakai.id";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/media/api/"],
    },
    sitemap: [BASE + "/sitemap.xml", BASE + "/news-sitemap.xml"],
    host: BASE,
  };
}
