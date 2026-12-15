import assert from "node:assert/strict";
import test from "node:test";
import { invalidateAdminData, prefetchAdminData } from "../app/media/lib/admin-data.ts";

test("admin data prefetch deduplicates in-flight requests and caches the result", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async (input, init) => {
    calls += 1;
    assert.equal(input, "/media/api/admin/dashboard");
    assert.equal(init?.cache, "no-store");
    assert.equal(init?.credentials, "same-origin");
    return new Response(JSON.stringify({ stats: { postsCount: 3 } }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };

  try {
    invalidateAdminData("dashboard");
    const [first, second] = await Promise.all([
      prefetchAdminData("dashboard"),
      prefetchAdminData("dashboard"),
    ]);
    assert.deepEqual(first, { stats: { postsCount: 3 } });
    assert.deepEqual(second, first);
    await prefetchAdminData("dashboard");
    assert.equal(calls, 1);

    invalidateAdminData("dashboard");
    await prefetchAdminData("dashboard");
    assert.equal(calls, 2);
  } finally {
    invalidateAdminData("dashboard");
    globalThis.fetch = originalFetch;
  }
});
