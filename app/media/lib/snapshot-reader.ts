import { createHash, createHmac } from "node:crypto";
import type { PublicArticle, PublicArticleSummary } from "./content";
import type { CategoryId, Locale } from "./site";

const HASH = /^[0-9a-f]{64}$/;
export const ASSET_KEY = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp|avif)$/i;
const ARTICLE_KEY = /^articles\/([0-9a-f]{64})\.json$/;
const SLUG = /^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u;
const CATEGORIES = new Set(["anime", "manga", "gaming", "vtuber", "culture"]);
const MIME: Record<string, string> = { jpg: "image/jpeg", png: "image/png", webp: "image/webp", avif: "image/avif" };
const EMPTY = createHash("sha256").update("").digest("hex");
const sha = (data: string | Uint8Array) => createHash("sha256").update(data).digest("hex");
const mac = (key: string | Buffer, data: string) => createHmac("sha256", key).update(data).digest();

type Config = { account: string; bucket: string; access: string; secret: string };
type Entry = PublicArticleSummary & { object: string; publishedAt: string; updatedAt: string; isNews: boolean; alternates: Partial<Record<Locale, string>> };
type ImageInfo = { size: number; sha256: string; mime: string; expiresAt: string };
type Manifest = { version: 1; index: Record<Locale, Entry[]>; images: Record<string, ImageInfo> };
type ArticleObject = { article: PublicArticle; alternates: Partial<Record<Locale, string>> };

function record(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

export function snapshotEnabled() {
  return process.env.ASAKAI_MEDIA_SNAPSHOT_ENABLED === "1";
}

export function snapshotConfig(): Config {
  const account = process.env.R2_ACCOUNT_ID || "";
  const bucket = process.env.R2_BUCKET || "";
  const access = process.env.R2_READ_ACCESS_KEY_ID || "";
  const secret = process.env.R2_READ_SECRET_ACCESS_KEY || "";
  if (!/^[0-9a-f]{32}$/.test(account) || !/^[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$/.test(bucket) || !access || !secret) {
    throw new Error("Snapshot reader is not configured");
  }
  return { account, bucket, access, secret };
}

// S3 Signature V4 for read-only, path-style GET requests to the fixed R2 endpoint.
export function signR2Get(config: Config, key: string, now = new Date()) {
  if (!/^(?:current\.json|manifests\/[0-9a-f]{64}\.json|articles\/[0-9a-f]{64}\.json|assets\/[0-9a-f]{64})$/.test(key)) {
    throw new Error("Invalid snapshot object key");
  }
  const host = config.account + ".r2.cloudflarestorage.com";
  const path = "/" + config.bucket + "/" + key;
  const date = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const day = date.slice(0, 8);
  const signed = "host;x-amz-content-sha256;x-amz-date";
  const headers = "host:" + host + "\nx-amz-content-sha256:" + EMPTY + "\nx-amz-date:" + date + "\n";
  const canonical = ["GET", path, "", headers, signed, EMPTY].join("\n");
  const scope = day + "/auto/s3/aws4_request";
  const toSign = ["AWS4-HMAC-SHA256", date, scope, sha(canonical)].join("\n");
  const signingKey = mac(mac(mac(mac("AWS4" + config.secret, day), "auto"), "s3"), "aws4_request");
  const signature = mac(signingKey, toSign).toString("hex");
  return {
    url: "https://" + host + path,
    headers: {
      "x-amz-date": date,
      "x-amz-content-sha256": EMPTY,
      authorization: "AWS4-HMAC-SHA256 Credential=" + config.access + "/" + scope +
        ", SignedHeaders=" + signed + ", Signature=" + signature,
    },
  };
}

async function limitedBody(response: Response, limit: number) {
  const declared = response.headers.get("content-length");
  if (declared && (!/^\d+$/.test(declared) || Number(declared) > limit)) throw new Error("Snapshot object too large");
  if (!response.body) throw new Error("Empty snapshot response");
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > limit) { await reader.cancel(); throw new Error("Snapshot object too large"); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  return Buffer.concat(chunks, size);
}

export function validateManifest(value: unknown): Manifest {
  if (!record(value) || value.version !== 1 || !record(value.index) || !record(value.images)) {
    throw new Error("Invalid snapshot manifest");
  }
  let count = 0;
  for (const locale of ["id", "en"] as const) {
    const entries = value.index[locale];
    if (!Array.isArray(entries)) throw new Error("Invalid snapshot index");
    const slugs = new Set<string>();
    for (const entry of entries) {
      if (++count > 100_000 || !record(entry) || typeof entry.slug !== "string" ||
          entry.slug.length > 250 || !SLUG.test(entry.slug) || slugs.has(entry.slug) ||
          typeof entry.object !== "string" || !ARTICLE_KEY.test(entry.object) ||
          typeof entry.categoryId !== "string" || !CATEGORIES.has(entry.categoryId) ||
          typeof entry.title !== "string" || typeof entry.excerpt !== "string" || entry.isSample !== false ||
          typeof entry.publishedAt !== "string" || !Number.isFinite(Date.parse(entry.publishedAt)) ||
          typeof entry.updatedAt !== "string" || !Number.isFinite(Date.parse(entry.updatedAt)) ||
          typeof entry.isNews !== "boolean" || !record(entry.alternates)) {
        throw new Error("Invalid snapshot entry");
      }
      for (const [language, url] of Object.entries(entry.alternates)) {
        if ((language !== "id" && language !== "en") || typeof url !== "string") throw new Error("Invalid snapshot alternate");
        const match = /^https:\/\/asakai\.id\/media\/(id|en)\/article\/([^/]+)\/$/.exec(url);
        let slug = "";
        try { slug = match ? decodeURIComponent(match[2]) : ""; } catch { /* invalid encoding */ }
        if (!match || match[1] !== language || !SLUG.test(slug) || (language === locale && slug !== entry.slug)) {
          throw new Error("Invalid snapshot alternate");
        }
      }
      if (typeof entry.alternates[locale] !== "string") throw new Error("Missing snapshot alternate");
      slugs.add(entry.slug);
    }
  }
  for (const [key, image] of Object.entries(value.images)) {
    const match = ASSET_KEY.exec(key);
    if (!match || !record(image) || typeof image.sha256 !== "string" || !HASH.test(image.sha256) ||
        !Number.isInteger(image.size) || Number(image.size) < 1 || Number(image.size) > 5 * 1024 * 1024 ||
        image.mime !== MIME[match[1].toLowerCase()] || typeof image.expiresAt !== "string" ||
        !Number.isFinite(Date.parse(image.expiresAt))) throw new Error("Invalid snapshot image");
  }
  return value as Manifest;
}

const RETENTION_MS = 30 * 24 * 60 * 60 * 1000;
function current(entry: Entry, now: number) {
  const published = Date.parse(entry.publishedAt);
  return published <= now && published >= now - RETENTION_MS;
}

function summary(entry: Entry): PublicArticleSummary {
  const { object: _object, publishedAt: _publishedAt, updatedAt: _updatedAt, isNews: _isNews, alternates: _alternates, ...result } = entry;
  return result;
}

export function snapshotSummaries(manifest: Manifest, locale: Locale, options: {
  category?: CategoryId; query?: string; limit?: number;
} = {}, now = Date.now()) {
  if (locale !== "id" && locale !== "en") throw new Error("Invalid locale");
  const query = (options.query || "").trim().slice(0, 100).toLocaleLowerCase();
  let rows = manifest.index[locale].filter(row => current(row, now));
  if (options.category) rows = rows.filter(row => row.categoryId === options.category);
  if (query) rows = rows.filter(row => (row.title + "\n" + row.excerpt).toLocaleLowerCase().includes(query));
  const limit = Number.isFinite(options.limit) ? Math.max(1, Math.min(50, Math.floor(options.limit!))) : query ? 20 : 50;
  const result = rows.slice(0, limit).map(summary);
  if (!options.category && !query) result.sort((a, b) => Number(b.featured) - Number(a.featured));
  return result;
}

export function snapshotSitemapEntries(manifest: Manifest, newsOnly = false, now = Date.now()) {
  return (["id", "en"] as const).flatMap(locale => manifest.index[locale]
    .filter(entry => current(entry, now) && (!newsOnly || (entry.isNews && Date.parse(entry.publishedAt) >= now - 48 * 60 * 60 * 1000)))
    .map(entry => ({
      locale, slug: entry.slug, title: entry.title, publishedAt: entry.publishedAt,
      updatedAt: entry.updatedAt, categoryKey: entry.categoryId,
      // A public canonical URL groups translations without exposing database IDs.
      postId: entry.alternates.id || entry.alternates.en,
    })));
}

export function createSnapshotReader(config: Config, fetcher: typeof fetch = fetch, clock = Date.now) {
  let cached: { digest: string; manifest: Manifest; until: number } | undefined;
  let pending: Promise<Manifest> | undefined;

  async function object(key: string, limit: number, digest?: string) {
    const signed = signR2Get(config, key);
    const response = await fetcher(signed.url, {
      headers: signed.headers, cache: "no-store", redirect: "error", signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) throw new Error("Snapshot storage unavailable");
    const bytes = await limitedBody(response, limit);
    if (digest && sha(bytes) !== digest) throw new Error("Snapshot integrity check failed");
    return bytes;
  }

  async function load(): Promise<Manifest> {
    if (cached && cached.until > clock()) return cached.manifest;
    if (pending) return pending;
    pending = (async () => {
      const pointer = JSON.parse((await object("current.json", 8192)).toString("utf8"));
      if (!record(pointer) || pointer.version !== 1 || typeof pointer.manifest !== "string" || !HASH.test(pointer.manifest)) {
        throw new Error("Invalid snapshot pointer");
      }
      const digest = pointer.manifest;
      const manifest = cached?.digest === digest ? cached.manifest : validateManifest(JSON.parse(
        (await object("manifests/" + digest + ".json", 64 * 1024 * 1024, digest)).toString("utf8"),
      ));
      cached = { digest, manifest, until: clock() + 10_000 };
      return manifest;
    })();
    try { return await pending; } finally { pending = undefined; }
  }

  async function article(locale: Locale, slug: string) {
    if ((locale !== "id" && locale !== "en") || slug.length > 250 || !SLUG.test(slug)) return null;
    const manifest = await load();
    const now = clock();
    const entry = manifest.index[locale].find(row => row.slug === slug && current(row, now));
    // An absent snapshot entry may be an older, still-published origin article.
    if (!entry) return null;
    const match = ARTICLE_KEY.exec(entry.object)!;
    const data = JSON.parse((await object(entry.object, 8 * 1024 * 1024, match[1])).toString("utf8")) as ArticleObject;
    if (!record(data) || !record(data.article) || data.article.slug !== slug || data.article.isSample !== false) {
      throw new Error("Invalid snapshot article");
    }
    const others = manifest.index[locale].filter(row => row.slug !== slug && current(row, now));
    const related = [...others.filter(row => row.categoryId === entry.categoryId),
      ...others.filter(row => row.categoryId !== entry.categoryId)].slice(0, 2).map(summary);
    return { article: data.article, related, alternates: data.alternates || {} };
  }

  async function asset(key: string) {
    if (!ASSET_KEY.test(key)) return null;
    const manifest = await load();
    const info = Object.prototype.hasOwnProperty.call(manifest.images, key) ? manifest.images[key] : undefined;
    if (!info || Date.parse(info.expiresAt) < clock()) return null;
    const bytes = await object("assets/" + info.sha256, info.size, info.sha256);
    if (bytes.length !== info.size) throw new Error("Invalid snapshot image size");
    return { bytes, mime: info.mime, digest: info.sha256 };
  }
  return { load, article, asset };
}

let reader: ReturnType<typeof createSnapshotReader> | undefined;
export function getSnapshotReader() {
  if (!snapshotEnabled()) throw new Error("Snapshot reader disabled");
  return reader || (reader = createSnapshotReader(snapshotConfig()));
}
