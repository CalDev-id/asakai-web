import assert from "node:assert/strict";
import test from "node:test";
import { buildMediaSitemap } from "../app/media/lib/media-sitemap.ts";

const entry = { postId: "one", locale: "id", slug: "berita-anime", categoryKey: "anime", updatedAt: "2026-12-15T10:00:00Z" };

test("includes published locale pages and matching translated article alternates", () => {
  const xml = buildMediaSitemap([entry, { ...entry, locale: "en", slug: "anime-news" }]);
  assert.ok(xml.includes("<loc>https://asakai.id/media/id/</loc>"));
  assert.ok(xml.includes("<loc>https://asakai.id/media/en/anime/</loc>"));
  assert.ok(xml.includes('hreflang="en" href="https://asakai.id/media/en/article/anime-news/"'));
  assert.ok(xml.includes("<lastmod>2026-12-15T10:00:00.000Z</lastmod>"));
  assert.ok(!xml.includes("/manga/"));
});

test("does not invent translations or include invalid locales and dates", () => {
  const xml = buildMediaSitemap([{ ...entry, slug: "judul-新", updatedAt: "invalid" }, { ...entry, locale: "fr" }]);
  assert.ok(xml.includes("judul-%E6%96%B0/"));
  assert.ok(!xml.includes("hreflang="));
  assert.ok(!xml.includes("<lastmod>"));
  assert.ok(!xml.includes("/fr/"));
});

test("deduplicates URLs and emits valid empty sitemap", () => {
  const xml = buildMediaSitemap([entry, entry]);
  assert.equal((xml.match(/<loc>.*?article\//g) ?? []).length, 1);
  assert.ok(!buildMediaSitemap([]).includes("<url>"));
});
