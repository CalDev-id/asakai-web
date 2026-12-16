import { get } from "node:https";

// Use a direct, bounded health probe so Next's data cache cannot retain an
// earlier healthy response through an outage. This endpoint does not query the DB.
async function probeOrigin(url: URL): Promise<boolean> {
  return new Promise(resolve => {
    const request = get(url, { signal: AbortSignal.timeout(1500) }, response => {
      if (response.statusCode !== 200) { response.resume(); resolve(false); return; }
      let body = "";
      response.setEncoding("utf8");
      response.on("data", (chunk: string) => {
        body += chunk;
        if (body.length > 1024) { response.destroy(); resolve(false); }
      });
      response.on("error", () => resolve(false));
      response.on("end", () => {
        try {
          const data = JSON.parse(body);
          resolve(data?.status === "ok" && data?.service === "asakai-media");
        } catch { resolve(false); }
      });
    });
    request.on("error", () => resolve(false));
  });
}

export function createOriginHealth(origin: string, probe = probeOrigin, clock = Date.now) {
  let checkedUntil = 0;
  let available = false;
  let pending: Promise<boolean> | undefined;
  return async function isAvailable() {
    if (clock() < checkedUntil) return available;
    if (!pending) {
      pending = (async () => {
        try { available = await probe(new URL("/api/health", origin)); }
        catch { available = false; }
        checkedUntil = clock() + (available ? 30_000 : 10_000);
        return available;
      })().finally(() => { pending = undefined; });
    }
    return pending;
  };
}
