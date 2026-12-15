import assert from "node:assert/strict";
import test from "node:test";
import { normalizeUploadedMediaUrl } from "../app/media/lib/media-url.ts";

const storageKey = "86fe210b-5f79-4d11-a51c-7947aaaebfe8.png";
const expected = "/media/assets/" + storageKey;

test("prefers a valid storage key from the upload API", () => {
  assert.equal(normalizeUploadedMediaUrl({ storageKey }, "/invalid"), expected);
});

test("normalizes a legacy /media/{storageKey} path", () => {
  assert.equal(normalizeUploadedMediaUrl(undefined, "/media/" + storageKey), expected);
});

test("does not double-prefix an existing /media/assets path", () => {
  assert.equal(normalizeUploadedMediaUrl(null, expected), expected);
});

test("accepts the branded API host when an absolute URL is returned", () => {
  assert.equal(
    normalizeUploadedMediaUrl(null, "https://media-api.asakai.id/media/" + storageKey),
    expected,
  );
});

test("rejects absolute URLs from untrusted hosts", () => {
  assert.equal(
    normalizeUploadedMediaUrl(null, "https://example.com/media/" + storageKey),
    null,
  );
});

test("rejects protocol-relative external URLs", () => {
  assert.equal(normalizeUploadedMediaUrl(null, "//example.com/media/" + storageKey), null);
});

test("rejects malformed storage keys and paths", () => {
  assert.equal(normalizeUploadedMediaUrl({ storageKey: "../secret.png" }, "/media/not-an-asset"), null);
});

test("rejects storage-key extensions the backend does not serve", () => {
  assert.equal(
    normalizeUploadedMediaUrl({ storageKey: "86fe210b-5f79-4d11-a51c-7947aaaebfe8.jpeg" }, null),
    null,
  );
});

test("rejects empty and oversized URLs", () => {
  assert.equal(normalizeUploadedMediaUrl(null, ""), null);
  assert.equal(normalizeUploadedMediaUrl(null, "x".repeat(2049)), null);
});
