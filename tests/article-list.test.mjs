import test from "node:test";
import assert from "node:assert/strict";
import { aggregateArticleViews, articleViews, normalizeArticlePath } from "../app/media/lib/article-list.ts";
test("article views combine published locale paths, not drafts or other pages", () => {
  const counts = aggregateArticleViews([
    {path:"/media/id/article/miku/",views:4},
    {path:"/media/id/article/miku",views:3},
    {path:"/media/en/article/miku-en",views:5},
    {path:"/media/en/article/draft",views:99},
    {path:"/media/en/",views:100},
  ]);
  assert.equal(articleViews({translations:[
    {locale:"id",slug:"miku",status:"PUBLISHED"},
    {locale:"en",slug:"miku-en",status:"PUBLISHED"},
    {locale:"en",slug:"draft",status:"DRAFT"},
  ]}, counts),12);
  assert.equal(articleViews({translations:[]},counts),0);
  assert.equal(normalizeArticlePath("/media/en/article/%ZZ"),null);
  assert.equal(normalizeArticlePath("/media/en/article/miku/extra"),null);
  assert.equal(normalizeArticlePath("/media/en/article/miku%20test/"),"/media/en/article/miku test");
});
