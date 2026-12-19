import test from "node:test";
import assert from "node:assert/strict";
import { formatPublicationDate } from "../app/media/lib/publication-date.ts";
import { getHomeStories, getCategoryStories } from "../app/media/lib/homepage-samples.ts";

test("publication dates use Jakarta time consistently across media pages", () => {
  const publishedAt = "2026-12-18T19:15:35.738Z";
  const article = { slug: "miku", title: "Miku", excerpt: "", categoryId: "anime", categoryName: "Anime", isSample: false, publishedAt };
  for (const locale of ["en", "id"]) {
    const expected = locale === "en" ? "19 Dec 2026" : "19 Des 2026";
    assert.equal(formatPublicationDate(publishedAt, locale), expected);
    assert.equal(formatPublicationDate(getHomeStories([article], locale)[0].date, locale), expected);
    assert.equal(formatPublicationDate(getCategoryStories([article], locale, "anime")[0].date, locale), expected);
  }
});

test("Jakarta midnight boundary, date-only previews and missing dates", () => {
  assert.equal(formatPublicationDate("2026-12-18T16:59:59Z", "en"), "18 Dec 2026");
  assert.equal(formatPublicationDate("2026-12-18T17:00:00Z", "en"), "19 Dec 2026");
  assert.equal(formatPublicationDate("2026-12-18", "en"), "18 Dec 2026");
  assert.equal(formatPublicationDate(undefined, "en"), "");
  assert.equal(formatPublicationDate("invalid", "id"), "");
});
