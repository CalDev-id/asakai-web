export class MediaNotFoundError extends Error {}
export class MediaUnavailableError extends Error {}

// Request-time, bounded cache. Successful origin responses live at most 30 s.
// Failures never populate the cache or return an expired response.
export function createOriginReader(fetcher: typeof fetch = fetch, clock = Date.now) {
  const cache = new Map<string, { text: string; until: number }>();
  const pending = new Map<string, Promise<string>>();
  let downUntil = 0;
  let cachedChars = 0;

  function remove(key: string) {
    const item = cache.get(key);
    if (item) { cachedChars -= item.text.length; cache.delete(key); }
  }

  async function read<T>(url: URL, revalidate: number): Promise<T> {
    const key = url.href;
    const existing = cache.get(key);
    if (existing && existing.until > clock()) return JSON.parse(existing.text) as T;
    remove(key);
    if (downUntil > clock()) throw new MediaUnavailableError("Asakai Media is temporarily unavailable");
    let request = pending.get(key);
    if (!request) {
      if (pending.size >= 128) throw new MediaUnavailableError("Asakai Media is busy");
      request = (async () => {
        let response: Response;
        try {
          response = await fetcher(url, { headers: { accept: "application/json" }, cache: "no-store",
            redirect: "error", signal: AbortSignal.timeout(4000) });
        } catch {
          downUntil = clock() + 5000;
          throw new MediaUnavailableError("Asakai Media is temporarily unavailable");
        }
        if (response.status === 404) throw new MediaNotFoundError("Article not found");
        if (response.status >= 500 || response.status === 429) {
          downUntil = clock() + 5000;
          throw new MediaUnavailableError("Asakai Media is temporarily unavailable");
        }
        if (!response.ok) throw new Error("Asakai Media request failed");
        let body: string;
        try {
          const length = response.headers.get("content-length");
          if (length && Number(length) > 8 * 1024 * 1024) throw new Error();
          if (!response.body) throw new Error();
          const reader = response.body.getReader(), decoder = new TextDecoder();
          let size = 0;
          body = "";
          try {
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              size += value.length;
              if (size > 8 * 1024 * 1024) { await reader.cancel(); throw new Error(); }
              body += decoder.decode(value, { stream: true });
            }
            body += decoder.decode();
          } finally { reader.releaseLock(); }
        } catch {
          downUntil = clock() + 5000;
          throw new MediaUnavailableError("Asakai Media response unavailable");
        }
        try { JSON.parse(body); } catch {
          downUntil = clock() + 5000;
          throw new MediaUnavailableError("Invalid Asakai Media response");
        }
        if (body.length > 8 * 1024 * 1024) throw new MediaUnavailableError("Asakai Media response too large");
        const ttl = Math.max(1, Math.min(30, revalidate)) * 1000;
        if (body.length <= 2 * 1024 * 1024) {
          while (cache.size && (cache.size >= 128 || cachedChars + body.length > 8 * 1024 * 1024)) {
            remove(cache.keys().next().value!);
          }
          cache.set(key, { text: body, until: clock() + ttl });
          cachedChars += body.length;
        }
        return body;
      })();
      pending.set(key, request);
    }
    try { return JSON.parse(await request) as T; }
    finally { if (pending.get(key) === request) pending.delete(key); }
  }
  return { read };
}
