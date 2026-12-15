import assert from "node:assert/strict";
import test from "node:test";
import { isAdminNavigationActive } from "../app/media/lib/admin-navigation.ts";

test("overview is active only on the admin overview route", () => {
  assert.equal(isAdminNavigationActive("/media/admin/", "/admin"), true);
  assert.equal(isAdminNavigationActive("/media/admin/articles/", "/admin"), false);
});

test("nested article routes keep the Artikel navigation item active", () => {
  assert.equal(isAdminNavigationActive("/media/admin/articles/", "/admin/articles"), true);
  assert.equal(isAdminNavigationActive("/media/admin/articles/new/", "/admin/articles"), true);
  assert.equal(isAdminNavigationActive("/media/admin/articles/post-123/", "/admin/articles"), true);
});

test("trailing slashes are normalized and sibling paths do not match", () => {
  assert.equal(isAdminNavigationActive("/media/admin/categories/", "/admin/categories"), true);
  assert.equal(isAdminNavigationActive("/media/admin/categories-extra/", "/admin/categories"), false);
});
