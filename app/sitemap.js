import { brands } from "./data";
import { mediaApiOrigin } from "./media/lib/config";

export const revalidate = 300;

const BASE = "https://asakai.id";
const locales = ["id", "en"];
const corporatePages = ["/", "/about/", "/brands/", "/contact/", ...brands.map((brand) => "/brands/" + brand.slug + "/")];
const staticMediaSections = ["about", "contact", "editorial-policy", "privacy-policy"];
const categoryMediaSections = ["anime", "manga", "gaming", "vtuber", "culture"];

function corporateUrl(locale, path) {
  return BASE + "/" + locale + (path === "/" ? "/" : path);
}

function mediaUrl(locale, path = "") {
  const suffix = path.split("/").filter(Boolean).join("/");
  return BASE + "/media/" + locale + (suffix ? "/" + suffix : "") + "/";
}

function languageAlternates(urlForPath, path) {
  return {
    id: urlForPath("id", path),
    en: urlForPath("en", path),
    "x-default": urlForPath("en", path),
  };
}

export default async function sitemap() {
  const lastModified = new Date("2026-12-14T00:00:00.000Z");
  const corporate = locales.flatMap((locale) =>
    corporatePages.map((path) => ({
      url: corporateUrl(locale, path),
      lastModified,
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: path === "/" ? 1 : path === "/brands/" ? 0.9 : 0.7,
      alternates: { languages: languageAlternates(corporateUrl, path) },
    })),
  );

  let articles = [];
  try {
    const response = await fetch(new URL("/api/v1/public/sitemap", mediaApiOrigin), {
      next: { revalidate: 300, tags: ["asakai-media-public-sitemap"] },
      headers: { accept: "application/json" },
    });
    if (response.ok) {
      const result = await response.json();
      articles = result.articles || [];
    }
  } catch (error) {
    console.error("[SITEMAP_MEDIA]", error);
  }

  const publishedLocales = new Set(articles.map((article) => article.locale));
  const publishedCategories = new Set(articles.map((article) => article.locale + ":" + article.categoryKey));
  const hasBothLocales = publishedLocales.has("id") && publishedLocales.has("en");

  const mediaStatic = locales.flatMap((locale) => [
    ...staticMediaSections.map((section) => ({
      url: mediaUrl(locale, section),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
      alternates: { languages: languageAlternates(mediaUrl, section) },
    })),
    ...(publishedLocales.has(locale) ? [
      {
        url: mediaUrl(locale),
        lastModified,
        changeFrequency: "daily",
        priority: 0.9,
        ...(hasBothLocales ? { alternates: { languages: languageAlternates(mediaUrl, "") } } : {}),
      },
      {
        url: mediaUrl(locale, "news"),
        lastModified,
        changeFrequency: "daily",
        priority: 0.8,
        ...(hasBothLocales ? { alternates: { languages: languageAlternates(mediaUrl, "news") } } : {}),
      },
    ] : []),
    ...categoryMediaSections
      .filter((section) => publishedCategories.has(locale + ":" + section))
      .map((section) => {
        const hasBothCategoryLocales = publishedCategories.has("id:" + section) && publishedCategories.has("en:" + section);
        return {
          url: mediaUrl(locale, section),
          lastModified,
          changeFrequency: "daily",
          priority: 0.7,
          ...(hasBothCategoryLocales ? { alternates: { languages: languageAlternates(mediaUrl, section) } } : {}),
        };
      }),
  ]);

  const articlesByPost = new Map();
  for (const article of articles) {
    if (!article.postId) continue;
    const group = articlesByPost.get(article.postId) || [];
    group.push(article);
    articlesByPost.set(article.postId, group);
  }

  const mediaArticles = articles.map((article) => {
    const translations = articlesByPost.get(article.postId) || [];
    const languages = Object.fromEntries(translations.map((translation) => [
      translation.locale, mediaUrl(translation.locale, "article/" + translation.slug),
    ]));
    const hasBothArticleLocales = Boolean(languages.en && languages.id);
    if (hasBothArticleLocales) languages["x-default"] = languages.en;
    return {
      url: mediaUrl(article.locale, "article/" + article.slug),
      lastModified: article.updatedAt ? new Date(article.updatedAt) : lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
      ...(hasBothArticleLocales ? { alternates: { languages } } : {}),
    };
  });

  return [...corporate, ...mediaStatic, ...mediaArticles];
}
