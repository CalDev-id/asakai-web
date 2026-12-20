export function safeExternalImage(value: unknown): string | null {
  if (typeof value !== "string" || value.length > 2048) return null;
  try {
    const u = new URL(value);
    if (u.protocol !== "https:" || u.username || u.password || u.port || u.hash ||
        !/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(u.hostname) ||
        /^(?:\d+\.)+\d+$/.test(u.hostname) || /(?:^|\.)(?:localhost|local|internal|lan|test)$/.test(u.hostname) ||
        !/\.(?:jpe?g|png|webp|avif)(?:$|\/)/i.test(u.pathname)) return null;
    return u.href;
  } catch { return null; }
}
export function safeYoutubeId(value: unknown): string | null {
  return typeof value === "string" && /^[A-Za-z0-9_-]{11}$/.test(value) ? value : null;
}
