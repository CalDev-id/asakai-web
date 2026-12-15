import assert from "node:assert/strict";
import test from "node:test";
import { buildNewsSitemap } from "../app/media/lib/news-sitemap.ts";
const now = Date.parse("2026-12-15T12:00:00Z");
const article = { locale:"id", slug:"anime-新", title:"Anime & <judul>", publishedAt:"2026-12-15T09:00:00Z" };
test("news XML escapes title, uses canonical and original publication date", () => {
  const result=buildNewsSitemap([article],now);
  assert.ok(result.includes("Anime &amp; &lt;judul&gt;"));
  assert.ok(result.includes("anime-%E6%96%B0/"));
  assert.ok(result.includes("<news:language>id</news:language>"));
  assert.ok(result.includes("2026-12-15T09:00:00.000Z"));
});
test("excludes old, future, undated and unsupported locale entries", () => {
  const result=buildNewsSitemap([ {...article,publishedAt:"2026-12-13T11:59:59Z"}, {...article,publishedAt:"2026-12-15T12:00:01Z"}, {...article,publishedAt:null}, {...article,locale:"fr"} ],now);
  assert.ok(!result.includes("<url>"));
});
test("caps news sitemap at 1000 items", () => {
  const result=buildNewsSitemap(Array.from({length:1002},(_,i)=>({...article,slug:"anime-"+i})),now);
  assert.equal((result.match(/<url>/g)||[]).length,1000);
});
