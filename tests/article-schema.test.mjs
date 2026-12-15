import assert from "node:assert/strict";
import test from "node:test";
import { articleStructuredData, serializeArticleSchema } from "../app/media/lib/article-schema.ts";

const canonical = "https://asakai.id/media/id/article/example/";
const article = { title: "Judul berita", excerpt: "Ringkasan", categoryName: "Anime", authorName: "Editor", isSample: false, isNews: true, featuredImageUrl: "/media/assets/example.webp", publishedAt: "2026-12-15T01:00:00Z", updatedAt: "2026-12-15T02:00:00Z" };
test("real articles include canonical, visible title, author, image and actual dates", () => {
  const data = articleStructuredData(article, "id", canonical);
  assert.equal(data["@type"], "NewsArticle");
  assert.equal(data.mainEntityOfPage["@id"], canonical);
  assert.equal(data.headline, article.title);
  assert.equal(data.author.name, article.authorName);
  assert.equal(data.publisher["@id"],"https://asakai.id/media/#organization");
  assert.deepEqual(data.image, ["https://asakai.id/media/assets/example.webp"]);
  assert.equal(data.datePublished, "2026-12-15T01:00:00.000Z");
  assert.equal(data.dateModified, "2026-12-15T02:00:00.000Z");
  assert.equal(data.inLanguage, "id");
});
test("sample content has no NewsArticle schema", () => {
  assert.equal(articleStructuredData({ ...article, isSample: true }, "en", canonical), null);
});
test("missing and invalid values are not fabricated", () => {
  const data = articleStructuredData({ ...article, publishedAt: undefined, updatedAt: "invalid", featuredImageUrl: "//example.org/x.jpg" }, "en", canonical);
  assert.equal(data.datePublished, undefined);
  assert.equal(data.dateModified, undefined);
  assert.equal(data.image, undefined);
});
test("JSON-LD escapes script terminators without changing the data", () => {
  const data = articleStructuredData({ ...article, title: "</script><script>alert(1)</script>" }, "id", canonical);
  const serialized = serializeArticleSchema(data);
  assert.ok(!serialized.includes("<"));
  assert.deepEqual(JSON.parse(serialized), data);
});

test("evergreen editorial content uses Article, not NewsArticle", () => {
  assert.equal(articleStructuredData({...article, isNews: false}, "id", canonical)["@type"], "Article");
});
