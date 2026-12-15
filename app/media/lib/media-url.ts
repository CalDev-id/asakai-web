const STORAGE_KEY_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(?:jpg|png|webp|avif)$/i;
const MEDIA_PATH_PATTERN = /^\/media\/(?:assets\/)?([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(?:jpg|png|webp|avif))$/i;
const ALLOWED_MEDIA_ORIGINS = new Set([
  "https://asakai.id",
  "https://media-api.asakai.id",
]);

type UploadedAsset = { storageKey?: unknown } | null | undefined;

/**
 * Convert upload API responses to the same-origin media proxy path.
 * Accepts both the current storageKey contract and legacy /media/{key} URLs.
 * Rejects external hosts, malformed keys, and duplicate /assets prefixes.
 */
export function normalizeUploadedMediaUrl(
  asset: UploadedAsset,
  url: unknown,
): string | null {
  const storageKey = asset && typeof asset.storageKey === "string"
    ? asset.storageKey
    : "";

  if (STORAGE_KEY_PATTERN.test(storageKey)) {
    return "/media/assets/" + storageKey;
  }

  if (typeof url !== "string" || url.length === 0 || url.length > 2048) {
    return null;
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url, "https://asakai.id");
  } catch {
    return null;
  }

  if (!ALLOWED_MEDIA_ORIGINS.has(parsedUrl.origin)) {
    return null;
  }

  const match = parsedUrl.pathname.match(MEDIA_PATH_PATTERN);
  return match ? "/media/assets/" + match[1] : null;
}
