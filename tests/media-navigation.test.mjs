import test from "node:test";
import assert from "node:assert/strict";
import { mediaLocale, mediaHref, mediaLanguagePath, mediaSections } from "../app/media-navigation.mjs";

test("media navigation keeps the public locale route", () => {
  assert.equal(mediaLocale("/media/id/"), "id");
  assert.equal(mediaLocale("/media/en/anime/"), "en");
  assert.equal(mediaLocale("/media/admin/"), null);
  assert.equal(mediaLocale("/id/"), null);
  assert.equal(mediaHref("id"), "/media/id/");
  assert.equal(mediaHref("en", "anime"), "/media/en/anime/");
  assert.equal(mediaSections.length, 6);
});
test("switches category language and uses translated article slugs when available", () => {
  assert.equal(mediaLanguagePath("/media/id/anime/", "en"), "/media/en/anime/");
  assert.equal(mediaLanguagePath("/media/id/article/judul/", "en", "https://asakai.id/media/en/article/title/"), "/media/en/article/title/");
  assert.equal(mediaLanguagePath("/media/id/article/judul/", "en"), "/media/en/");
  assert.equal(mediaLanguagePath("/media/id/article/judul/", "en", "https://example.org/media/en/article/title/"), "/media/en/");
});
