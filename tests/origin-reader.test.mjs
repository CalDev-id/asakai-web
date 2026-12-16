import test from "node:test";
import assert from "node:assert/strict";
import { createOriginReader, MediaNotFoundError, MediaUnavailableError } from "../app/media/lib/origin-reader.ts";

const url = new URL("https://media-api.asakai.id/api/v1/public/articles/example?locale=id");

test("origin cache deduplicates and expires without serving stale data", async () => {
  let now = 0, calls = 0, online = true;
  const reader = createOriginReader(async () => {
    calls++;
    if (!online) throw new Error("offline");
    return Response.json({ title: "story " + calls });
  }, () => now);
  const [a,b] = await Promise.all([reader.read(url,300),reader.read(url,300)]);
  assert.deepEqual(a,b);
  assert.equal(calls,1);
  now = 30001;
  online = false;
  await assert.rejects(reader.read(url,300), MediaUnavailableError);
  await assert.rejects(reader.read(url,300), MediaUnavailableError);
  assert.equal(calls,2);
  now += 5001;
  online = true;
  assert.equal((await reader.read(url,300)).title,"story 3");
});

test("404 stays authoritative and malformed responses are unavailable", async () => {
  let calls = 0, now = 0;
  const reader = createOriginReader(async () => {
    calls++;
    return calls === 1 ? new Response(null,{status:404}) : new Response("broken JSON");
  }, () => now);
  await assert.rejects(reader.read(url,30), MediaNotFoundError);
  await assert.rejects(reader.read(url,30), MediaUnavailableError);
  await assert.rejects(reader.read(url,30), MediaUnavailableError);
  assert.equal(calls,2);
});
