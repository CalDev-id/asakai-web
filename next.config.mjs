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
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/media/api/auth/:path*", destination: mediaOrigin + "/api/auth/:path*" },
        { source: "/media/api/:path*", destination: mediaOrigin + "/api/v1/:path*" },
        { source: "/media/assets/:storageKey", destination: mediaOrigin + "/media/:storageKey" },
      ],
    };
  },
};

export default config;
