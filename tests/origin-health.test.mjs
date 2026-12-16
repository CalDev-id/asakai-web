import test from "node:test";
import assert from "node:assert/strict";
import { createOriginHealth } from "../app/media/lib/origin-health.ts";

test("health checks are shared and recover after a short failure cache", async () => {
  let now = 100, calls = 0, online = true;
  const check = createOriginHealth("https://example.test", async url => {
    calls++;
    assert.equal(url.pathname, "/api/health");
    if (!online) throw new Error("offline");
    return true;
  }, () => now);
  assert.deepEqual(await Promise.all([check(), check()]), [true, true]);
  assert.equal(calls, 1);
  now += 30_001; online = false;
  assert.equal(await check(), false);
  assert.equal(await check(), false);
  assert.equal(calls, 2);
  now += 10_001; online = true;
  assert.equal(await check(), true);
  assert.equal(calls, 3);
});
