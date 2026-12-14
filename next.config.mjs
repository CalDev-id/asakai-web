const configuredOrigin = process.env.ASAKAI_MEDIA_API_ORIGIN || "https://asakaimedia.caldev.my.id";
const mediaOrigin = new URL(configuredOrigin).origin;

const config = {
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/media/api/auth/:path*",
          destination: mediaOrigin + "/api/auth/:path*",
        },
        {
          source: "/media/api/:path*",
          destination: mediaOrigin + "/api/v1/:path*",
        },
        {
          source: "/media/assets/:storageKey",
          destination: mediaOrigin + "/media/:storageKey",
        },
      ],
    };
  },
};

export default config;
