import { mediaApiOrigin } from "@media/lib/config";
import { ASSET_KEY, getSnapshotReader, snapshotEnabled } from "@media/lib/snapshot-reader";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request, { params }: { params: Promise<{ storageKey: string }> }) {
  const { storageKey } = await params;
  if (!ASSET_KEY.test(storageKey)) return new Response(null, { status: 404 });
  try {
    const headers = new Headers();
    const etag = request.headers.get("if-none-match");
    if (etag) headers.set("if-none-match", etag);
    const response = await fetch(new URL("/media/" + storageKey, mediaApiOrigin), {
      headers, cache: "no-store", redirect: "error", signal: AbortSignal.timeout(4000),
    });
    if (response.status === 304) return new Response(null, { status: 304, headers: { ETag: response.headers.get("etag") || etag || "" } });
    if (response.status === 404 || response.status === 410) return new Response(null, { status: response.status });
    if (response.ok && response.body) {
      const safe = new Headers();
      for (const name of ["content-type", "cache-control", "etag", "last-modified"]) {
        const value = response.headers.get(name);
        if (value) safe.set(name, value);
      }
      safe.set("X-Content-Type-Options", "nosniff");
      return new Response(response.body, { status: 200, headers: safe });
    }
  } catch { /* Try the current public snapshot when the origin is unavailable. */ }
  if (snapshotEnabled()) {
    try {
      const image = await getSnapshotReader().asset(storageKey);
      if (image) {
        const tag = '"sha256-' + image.digest + '"';
        const headers = { "Content-Type": image.mime, "Cache-Control": "public, max-age=30, s-maxage=30",
          "X-Content-Type-Options": "nosniff", ETag: tag };
        if (request.headers.get("if-none-match") === tag) return new Response(null, { status: 304, headers });
        return new Response(new Uint8Array(image.bytes), { status: 200, headers });
      }
    } catch { /* An unverified image must never be served. */ }
  }
  return new Response(null, { status: 503, headers: { "Cache-Control": "no-store", "Retry-After": "30" } });
}
