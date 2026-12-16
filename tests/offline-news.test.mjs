import test from "node:test";
import assert from "node:assert/strict";
import { offlineNews, offlineArticle } from "../app/media/lib/offline-news.ts";

test("offline examples are clearly marked, bilingual and unique", () => {
  const id = offlineNews("id"), en = offlineNews("en");
  assert.equal(id.length, 4);
  assert.equal(new Set(id.map(a => a.slug)).size, 4);
  assert.ok([...id, ...en].every(a => a.isSample && a.isNews && !a.publishedAt));
  assert.notEqual(id[0].title, en[0].title);
  assert.equal(offlineNews("id", { category: "manga", limit: 1 })[0].categoryId, "manga");
  assert.equal(offlineNews("id", { query: "no matching phrase" }).length, 0);
});
test("only a known sample has an offline article", () => {
  const first = offlineNews("id")[0];
  assert.equal(offlineArticle("id", first.slug).article.slug, first.slug);
  assert.equal(offlineArticle("id", "real-published-article"), null);
});
