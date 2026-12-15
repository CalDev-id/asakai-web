const SITE_URL = "https://asakai.id";
const SOCIAL_IMAGE = "/brands/asakai-media.webp";

const KEYWORDS = {
  id: ["Asakai Indonesia", "ekosistem anime Indonesia", "komunitas digital Indonesia"],
  en: ["Asakai Indonesia", "Indonesian anime ecosystem", "digital communities Indonesia"]
};

function normalizePath(path = "/") {
  const segments = path.split("/").filter(Boolean);
  return segments.length ? `/${segments.join("/")}/` : "/";
}

export function createPageMetadata(locale, {
  path = "/",
  title = "Asakai Indonesia | Ekosistem Anime & Digital",
  description,
  keywords = []
}) {
  const lang = locale === "id" ? "id" : "en";
  const route = normalizePath(path);
  const localizedUrl = (code) => `${SITE_URL}/${code}${route}`;
  const canonical = localizedUrl(lang);
  const fullTitle = title.toLowerCase().includes("asakai") ? title : `${title} | Asakai`;
  const pageDescription = description || "Asakai is an Indonesian anime and digital ecosystem connecting communities, editorial media, creativity, and technology.";

  return {
    title: { absolute: fullTitle },
    description: pageDescription,
    keywords: [...KEYWORDS[lang], ...keywords],
    alternates: {
      canonical,
      languages: {
        en: localizedUrl("en"),
        id: localizedUrl("id"),
        "x-default": localizedUrl("en")
      }
    },
    openGraph: {
      type: "website",
      siteName: "Asakai",
      title: fullTitle,
      description: pageDescription,
      url: canonical,
      locale: lang === "id" ? "id_ID" : "en_US",
      alternateLocale: lang === "id" ? ["en_US"] : ["id_ID"],
      images: [{
        url: SOCIAL_IMAGE,
        width: 1200,
        height: 1200,
        alt: "Asakai - Indonesian Anime & Digital Ecosystem"
      }]
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: pageDescription,
      images: [SOCIAL_IMAGE]
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1
      }
    }
  };
}
