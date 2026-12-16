import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import {
  createSnapshotReader, signR2Get, snapshotSummaries, snapshotSitemapEntries, validateManifest,
} from "../app/media/lib/snapshot-reader.ts";

const hash = data => createHash("sha256").update(data).digest("hex");
const config = { account: "0".repeat(32), bucket: "test-bucket", access: "fixture-access", secret: "fixture-secret" };
const imageKey = "00000000-0000-0000-0000-000000000001.png";
const NOW = Date.parse("2026-12-16T00:00:00Z");

function fixture() {
  const objects = new Map();
  const image = Buffer.from("image bytes");
  objects.set("assets/" + hash(image), image);
  const entry = (slug, categoryId, featured = false) => {
    const article = { slug, categoryId, title: slug, excerpt: "Story " + slug, isSample: false,
      featured, readMinutes: 1, symbol: "A", categoryName: categoryId, featuredImageUrl: "/media/assets/" + imageKey };
    const body = Buffer.from(JSON.stringify({ article, alternates: { id: "https://asakai.id/media/id/article/" + slug + "/" } }));
    const object = "articles/" + hash(body) + ".json";
    objects.set(object, body);
    return { ...article, object, publishedAt: "2026-12-15T00:00:00Z", updatedAt: "2026-12-15T00:00:00Z", isNews: true,
      alternates: { id: "https://asakai.id/media/id/article/" + encodeURIComponent(slug) + "/" } };
  };
  const manifest = { version: 1, index: { id: [entry("日本", "anime"), entry("game", "gaming", true), entry("anime", "anime")], en: [] },
    images: { [imageKey]: { size: image.length, sha256: hash(image), mime: "image/png", expiresAt: "2027-01-14T00:00:00Z" } } };
  function publish(value = manifest) {
    const bytes = Buffer.from(JSON.stringify(value)), digest = hash(bytes);
    objects.set("manifests/" + digest + ".json", bytes);
    objects.set("current.json", Buffer.from(JSON.stringify({ version: 1, manifest: digest })));
  }
  publish();
  const calls = [];
  const fetcher = async (url, init) => {
    const parsed = new URL(url);
    assert.equal(parsed.hostname, config.account + ".r2.cloudflarestorage.com");
    assert.match(init.headers.authorization, /^AWS4-HMAC-SHA256 /);
    const key = parsed.pathname.slice(("/" + config.bucket + "/").length);
    calls.push(key);
    return new Response(objects.get(key) ?? null, { status: objects.has(key) ? 200 : 404 });
  };
  return { objects, manifest, publish, calls, fetcher };
}

test("S3 signing matches botocore S3SigV4Auth", () => {
  const signed = signR2Get(config, "current.json", new Date("2026-12-16T00:00:00.000Z"));
  assert.match(signed.headers.authorization, /Signature=e42bf650e33616e75dec78c06f96ff1b172ec0772ac1cae42a1d26b3cf65a9e2$/);
  assert.throws(() => signR2Get(config, "../secret"));
});

test("read current bilingual index, article and verified shared image", async () => {
  const f = fixture(), reader = createSnapshotReader(config, f.fetcher, () => NOW);
  const [manifest, article, image] = await Promise.all([reader.load(), reader.article("id", "日本"), reader.asset(imageKey)]);
  assert.equal(f.calls.filter(x => x === "current.json").length, 1);
  assert.equal(article.article.slug, "日本");
  assert.equal(article.related.length, 2);
  assert.equal(article.related[0].slug, "anime");
  assert.equal(image.mime, "image/png");
  assert.equal(image.bytes.toString(), "image bytes");
  assert.deepEqual(snapshotSummaries(manifest, "id", { category: "anime" }, NOW).map(x => x.slug), ["日本", "anime"]);
  assert.deepEqual(snapshotSummaries(manifest, "id", { query: "game" }, NOW).map(x => x.slug), ["game"]);
  assert.equal(snapshotSummaries(manifest, "id", { limit: 2 }, NOW)[0].slug, "game");
  assert.equal(snapshotSitemapEntries(manifest, true, NOW).length, 3);
  assert.equal(snapshotSitemapEntries(manifest, true, NOW + 48 * 3600000).length, 0);
  assert.equal(await reader.article("id", "older-article"), null);
  assert.equal(await reader.asset("invalid"), null);
});

test("pointer refreshes and never serves stale data after an error", async () => {
  const f = fixture(); let now = 0;
  const reader = createSnapshotReader(config, f.fetcher, () => now);
  await reader.load();
  f.publish({ ...f.manifest, index: { id: [], en: [] }, images: {} });
  assert.equal((await reader.load()).index.id.length, 3);
  now = 10001;
  assert.equal((await reader.load()).index.id.length, 0);
  now += 10001;
  f.objects.delete("current.json");
  await assert.rejects(reader.load(), /unavailable/);
});

test("corrupt manifest, article and image fail closed", async () => {
  const f = fixture();
  const pointer = JSON.parse(f.objects.get("current.json"));
  const manifestKey = "manifests/" + pointer.manifest + ".json";
  const manifestBytes = f.objects.get(manifestKey);
  f.objects.set(manifestKey, Buffer.from("{}"));
  await assert.rejects(createSnapshotReader(config, f.fetcher).load(), /integrity/);
  f.objects.set(manifestKey, manifestBytes);
  f.objects.set(f.manifest.index.id[0].object, Buffer.from("{}"));
  const reader = createSnapshotReader(config, f.fetcher, () => NOW);
  await assert.rejects(reader.article("id", "日本"), /integrity/);
  f.objects.set("assets/" + f.manifest.images[imageKey].sha256, Buffer.from("bad"));
  await assert.rejects(reader.asset(imageKey), /integrity/);
});

test("sitemap pairs public translations and includes only recent news", () => {
  const f = fixture(), id = f.manifest.index.id[0];
  const alternates = { id: id.alternates.id, en: "https://asakai.id/media/en/article/japan/" };
  id.alternates = alternates;
  f.manifest.index.en = [{ ...id, slug: "japan", alternates }];
  f.manifest.index.id[1].isNews = false;
  const manifest = validateManifest(f.manifest);
  const entries = snapshotSitemapEntries(manifest, false, NOW);
  assert.equal(entries[0].postId, entries.at(-1).postId);
  assert.equal(snapshotSitemapEntries(manifest, true, NOW).length, 3);
});

test("expired snapshot entries and images cannot be served", async () => {
  const f = fixture();
  const later = Date.parse("2027-01-15T00:00:00Z");
  const reader = createSnapshotReader(config, f.fetcher, () => later);
  const manifest = await reader.load();
  assert.deepEqual(snapshotSummaries(manifest, "id", {}, later), []);
  assert.equal(await reader.article("id", "日本"), null);
  assert.equal(await reader.asset(imageKey), null);
});

test("reject malformed or duplicate entries and unreferenced images", async () => {
  const f = fixture();
  const bad = structuredClone(f.manifest);
  bad.index.id.push(bad.index.id[0]);
  assert.throws(() => validateManifest(bad), /Invalid snapshot entry/);
  bad.index.id.pop();
  bad.index.id[0].object = "../../secret";
  assert.throws(() => validateManifest(bad), /Invalid snapshot entry/);
  const reader = createSnapshotReader(config, f.fetcher);
  assert.equal(await reader.asset("00000000-0000-0000-0000-000000000002.png"), null);
  assert.equal(await reader.article("id", "../../secret"), null);
});
