import test from "node:test";
import assert from "node:assert/strict";
import { isPublicAnalyticsPath } from "../app/analytics-path.mjs";

test("analytics allows public localized pages", () => {
  for (const path of ["/", "/en/", "/id/about/", "/media/en/", "/media/id/anime", "/media/en/article/example"]) {
    assert.equal(isPublicAnalyticsPath(path), true, path);
  }
});

test("analytics excludes admin, authentication and API routes", () => {
  for (const path of ["/media/admin/", "/media/admin/articles", "/media/login", "/api/media/search", "/media", "/enough", "/media/en-admin"]) {
    assert.equal(isPublicAnalyticsPath(path), false, path);
  }
});
