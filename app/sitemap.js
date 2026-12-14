import { brands } from "./data";

export const dynamic = "force-dynamic";

const BASE = "https://asakai.id";
const MEDIA_API_ORIGIN = process.env.ASAKAI_MEDIA_API_ORIGIN || "https://asakaimedia.caldev.my.id";

const corporatePages = ["/", "/about/", "/brands/", "/contact/", ...brands.map((brand) => "/brands/" + brand.slug + "/")];
const mediaLocales = ["id", "en"];
const mediaSections = ["news", "anime", "manga", "gaming", "vtuber", "culture", "about", "contact", "editorial-policy", "privacy-policy"];

export default async function sitemap() {
  const lastModified = new Date("2026-12-14T00:00:00.000Z");
  const corporateUrl = (locale, path) => BASE + "/" + locale + (path === "/" ? "/" : path);
  const corporate = mediaLocales.flatMap((locale) =>
    corporatePages.map((path) => ({
      url: corporateUrl(locale, path),
      lastModified,
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: path === "/" ? 1 : path === "/brands/" ? 0.9 : path.startsWith("/brands/") ? 0.75 : 0.7,
      alternates: {
        languages: {
          en: corporateUrl("en", path),
          id: corporateUrl("id", path),
          "x-default": corporateUrl("en", path),
        },
      },
    })),
  );

  const mediaStatic = mediaLocales.flatMap((locale) => [
    { url: BASE + "/media/" + locale, lastModified, changeFrequency: "daily", priority: 0.9 },
    ...mediaSections.map((section) => ({
      url: BASE + "/media/" + locale + "/" + section,
      lastModified,
      changeFrequency: section === "news" ? "daily" : "monthly",
      priority: section === "news" ? 0.8 : 0.5,
    })),
  ]);

  let mediaArticles = [];
  try {
    const response = await fetch(new URL("/api/v1/public/sitemap", MEDIA_API_ORIGIN), { cache: "no-store" });
    if (response.ok) {
      const result = await response.json();
      mediaArticles = (result.articles || []).map((article) => ({
        url: BASE + "/media/" + article.locale + "/article/" + encodeURIComponent(article.slug),
        lastModified: article.updatedAt ? new Date(article.updatedAt) : lastModified,
        changeFrequency: "weekly",
        priority: 0.7,
      }));
    }
  } catch (error) {
    console.error("[SITEMAP_MEDIA]", error);
  }

  return [...corporate, ...mediaStatic, ...mediaArticles];
}
