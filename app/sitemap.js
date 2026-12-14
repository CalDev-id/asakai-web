import { brands } from "./data";

export const dynamic = "force-dynamic";

const BASE = "https://asakai.id";
const MEDIA_API_ORIGIN = process.env.ASAKAI_MEDIA_API_ORIGIN || "https://asakaimedia.caldev.my.id";
const locales = ["id", "en"];
const corporatePages = ["/", "/about/", "/brands/", "/contact/", ...brands.map((brand) => "/brands/" + brand.slug + "/")];
const staticMediaSections = ["about", "contact", "editorial-policy", "privacy-policy"];
const categoryMediaSections = ["anime", "manga", "gaming", "vtuber", "culture"];

export default async function sitemap() {
  const lastModified = new Date("2026-12-14T00:00:00.000Z");
  const corporate = locales.flatMap((locale) =>
    corporatePages.map((path) => ({
      url: BASE + "/" + locale + (path === "/" ? "/" : path),
      lastModified,
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: path === "/" ? 1 : path === "/brands/" ? 0.9 : 0.7,
    })),
  );

  let articles = [];
  try {
    const response = await fetch(new URL("/api/v1/public/sitemap", MEDIA_API_ORIGIN), { cache: "no-store" });
    if (response.ok) {
      const result = await response.json();
      articles = result.articles || [];
    }
  } catch (error) {
    console.error("[SITEMAP_MEDIA]", error);
  }

  const publishedLocales = new Set(articles.map((article) => article.locale));
  const publishedCategories = new Set(articles.map((article) => article.locale + ":" + article.categoryKey));

  const mediaStatic = locales.flatMap((locale) => [
    ...staticMediaSections.map((section) => ({
      url: BASE + "/media/" + locale + "/" + section,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    })),
    ...(publishedLocales.has(locale) ? [
      { url: BASE + "/media/" + locale, lastModified, changeFrequency: "daily", priority: 0.9 },
      { url: BASE + "/media/" + locale + "/news", lastModified, changeFrequency: "daily", priority: 0.8 },
    ] : []),
    ...categoryMediaSections
      .filter((section) => publishedCategories.has(locale + ":" + section))
      .map((section) => ({
        url: BASE + "/media/" + locale + "/" + section,
        lastModified,
        changeFrequency: "daily",
        priority: 0.7,
      })),
  ]);

  const mediaArticles = articles.map((article) => ({
    url: BASE + "/media/" + article.locale + "/article/" + encodeURIComponent(article.slug),
    lastModified: article.updatedAt ? new Date(article.updatedAt) : lastModified,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...corporate, ...mediaStatic, ...mediaArticles];
}
