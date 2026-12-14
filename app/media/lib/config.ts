const DEFAULT_MEDIA_API_ORIGIN = "https://media-api.asakai.id";
const configuredOrigin = process.env.ASAKAI_MEDIA_API_ORIGIN || DEFAULT_MEDIA_API_ORIGIN;

let parsedOrigin;
try {
  const parsedUrl = new URL(configuredOrigin);
  if (parsedUrl.protocol !== "https:") throw new Error("HTTPS is required.");
  parsedOrigin = parsedUrl.origin;
} catch {
  throw new Error("ASAKAI_MEDIA_API_ORIGIN must be a valid HTTPS origin.");
}

if (process.env.VERCEL && parsedOrigin !== DEFAULT_MEDIA_API_ORIGIN) {
  throw new Error("Production and preview deployments must use https://media-api.asakai.id.");
}

export const mediaApiOrigin = parsedOrigin;
