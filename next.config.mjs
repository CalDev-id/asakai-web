const DEFAULT_MEDIA_API_ORIGIN = "https://media-api.asakai.id";
const configuredOrigin = process.env.ASAKAI_MEDIA_API_ORIGIN || DEFAULT_MEDIA_API_ORIGIN;
const parsedOrigin = new URL(configuredOrigin).origin;

if (process.env.VERCEL && parsedOrigin !== DEFAULT_MEDIA_API_ORIGIN) {
  throw new Error("Set ASAKAI_MEDIA_API_ORIGIN to https://media-api.asakai.id in Vercel.");
}

const mediaOrigin = parsedOrigin;

const config = {
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  async headers() {
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
    ];
    const privateHeaders = [{ key: "Cache-Control", value: "private, no-store" }, { key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [
      { source: "/media/:path*", headers: security },
      { source: "/media/admin/:path*", headers: privateHeaders },
      { source: "/media/login/:path*", headers: privateHeaders },
      { source: "/media/api/:scope(admin|auth)/:path*", headers: privateHeaders },
      { source: "/api/media/revalidate", headers: privateHeaders },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/media/api/auth/:path*", destination: mediaOrigin + "/api/auth/:path*" },
        { source: "/media/api/:path*", destination: mediaOrigin + "/api/v1/:path*" },
        ...(process.env.ASAKAI_MEDIA_SNAPSHOT_ENABLED === "1" ? [] : [
        { source: "/media/assets/:storageKey", destination: mediaOrigin + "/media/:storageKey" },
        ]),
      ],
    };
  },
};

export default config;
