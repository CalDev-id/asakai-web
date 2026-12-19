import test from "node:test";
import assert from "node:assert/strict";
import { getHomeStories, getHomepageSample } from "../app/media/lib/homepage-samples.ts";

test("homepage examples have local images and bilingual previews", () => {
  const samples = getHomeStories([], "id");
  assert.equal(samples.length, 12);
  assert.ok(samples.every((story) => story.isSample && story.image.startsWith("/media-news-samples/")));
  assert.equal(getHomepageSample("en", "apothecary").title, "The Apothecary Diaries releases music video for Kenshi Yonezu’s song");
  assert.equal(getHomepageSample("id", "missing"), undefined);
});

test("published articles take precedence and API fallback samples are ignored", () => {
  const articles = [
    { slug: "fallback", isSample: true, featured: true },
    { slug: "latest", title: "Latest", excerpt: "News", categoryId: "anime", categoryName: "Anime", isSample: false },
    { slug: "feature", title: "Feature", excerpt: "News", categoryId: "anime", categoryName: "Anime", isSample: false, featured: true },
  ];
  const stories = getHomeStories(articles, "en");
  assert.deepEqual(stories.slice(0, 2).map((story) => story.slug), ["feature", "latest"]);
  assert.ok(!stories.some((story) => story.slug === "fallback"));
  assert.equal(stories.length, 12);
  assert.equal(stories[0].href, "/en/article/feature");
});

test("full published feed has no design samples", () => {
  const articles = Array.from({ length: 12 }, (_, i) => ({
    slug: "article-" + i, title: "Article " + i, excerpt: "", categoryId: "anime",
    categoryName: "Anime", isSample: false,
  }));
  assert.ok(getHomeStories(articles, "id").every((story) => !story.isSample));
});

test("story cards retain available publication dates and authors", () => {
  const base = { slug: "story", title: "Story", excerpt: "", categoryId: "anime", categoryName: "Anime", isSample: false };
  const [story] = getHomeStories([{ ...base, publishedAt: "2026-12-16T08:00:00Z", authorName: "Editor" }], "en");
  assert.equal(story.date, "2026-12-16T08:00:00Z");
  assert.equal(story.authorName, "Editor");
  assert.equal(getHomeStories([{ ...base, publishedAt: "invalid" }], "en")[0].date, undefined);
});

test("carousel can use more published stories without adding previews", () => {
  const articles = Array.from({ length: 25 }, (_, i) => ({
    slug: "article-" + i, title: "Article " + i, excerpt: "", categoryId: "anime",
    categoryName: "Anime", isSample: false,
  }));
  const stories = getHomeStories(articles, "id", 30);
  assert.equal(stories.length, 25);
  assert.ok(stories.every((story) => !story.isSample));
});

test("category stories prefer published articles and never mix categories", async () => {
  const { getCategoryStories } = await import("../app/media/lib/homepage-samples.ts");
  const articles = [
    { slug: "anime", title: "Anime", excerpt: "", categoryId: "anime", categoryName: "Anime", isSample: false },
    { slug: "manga", title: "Manga", excerpt: "", categoryId: "manga", categoryName: "Manga", isSample: false },
    { slug: "sample", title: "Sample", excerpt: "", categoryId: "anime", categoryName: "Anime", isSample: true },
  ];
  const anime = getCategoryStories(articles, "id", "anime");
  assert.deepEqual(anime.map((story) => story.href), ["/id/article/anime"]);
  assert.ok(anime.every((story) => !story.isSample));
});

test("category previews link to the matching preview and empty channels stay empty", async () => {
  const { getCategoryStories } = await import("../app/media/lib/homepage-samples.ts");
  const manga = getCategoryStories([], "en", "manga");
  assert.ok(manga.length > 0);
  assert.ok(manga.every((story) => story.categoryId === "manga" && story.isSample && story.href.startsWith("/en/preview/")));
  assert.deepEqual(getCategoryStories([], "id", "culture"), []);
  assert.equal(getCategoryStories([], "id", "news").length, 12);
});
