export type Locale = "id" | "en";
export type CategoryId = "anime" | "manga" | "gaming" | "vtuber" | "culture";

export const locales: Locale[] = ["id", "en"];

export const categories: {
  id: CategoryId;
  number: string;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
  seoTitle: Record<Locale, string>;
}[] = [
  {
    id: "anime",
    number: "01",
    name: { id: "Anime", en: "Anime" },
    description: {
      id: "Berita anime terbaru, jadwal rilis musim anime, ulasan, dan rekomendasi tontonan untuk penggemar anime di Indonesia.",
      en: "Anime news, seasonal release schedules, reviews, and viewing recommendations for anime fans in Indonesia.",
    },
    seoTitle: { id: "Berita & Rekomendasi Anime", en: "Anime News & Recommendations" },
  },
  {
    id: "manga",
    number: "02",
    name: { id: "Manga", en: "Manga" },
    description: {
      id: "Kabar manga terbaru, ulasan, manhwa, light novel, dan karya kreator Jepang untuk pembaca di Indonesia.",
      en: "Manga updates, reviews, manhwa, light novels, and Japanese creators for readers in Indonesia.",
    },
    seoTitle: { id: "Manga Terbaru & Ulasan", en: "Manga Updates & Reviews" },
  },
  {
    id: "gaming",
    number: "03",
    name: { id: "Gaming", en: "Gaming" },
    description: {
      id: "Berita dan ulasan game Jepang, JRPG, mobile game, serta perkembangan gaming yang terhubung dengan budaya pop Jepang.",
      en: "News and reviews on Japanese games, JRPGs, mobile games, and gaming trends connected to Japanese pop culture.",
    },
    seoTitle: { id: "Game Jepang & JRPG", en: "Japanese Games & JRPGs" },
  },
  {
    id: "vtuber",
    number: "04",
    name: { id: "VTuber", en: "VTuber" },
    description: {
      id: "Kabar VTuber Indonesia, kreator virtual, agensi, komunitas, dan perkembangan streaming dari dunia VTuber.",
      en: "VTuber news, virtual creators, agencies, communities, and streaming developments for fans in Indonesia.",
    },
    seoTitle: { id: "VTuber Indonesia & Kreator Virtual", en: "VTubers & Virtual Creators" },
  },
  {
    id: "culture",
    number: "05",
    name: { id: "Budaya Jepang", en: "Japanese Culture" },
    description: {
      id: "Jelajahi budaya pop Jepang melalui musik, film, event, tren, hiburan, dan cerita yang menarik bagi penggemar.",
      en: "Explore Japanese pop culture through music, film, events, trends, entertainment, and stories for fans.",
    },
    seoTitle: { id: "Budaya Pop Jepang & Hiburan", en: "Japanese Pop Culture & Entertainment" },
  },
];

export function getCategory(id: string) {
  return categories.find((category) => category.id === id);
}

export const siteName = "ASAKAI MEDIA";

const MEDIA_PUBLIC_BASE = "https://asakai.id/media";

export function localizedMediaUrl(locale: Locale, path = ""): string {
  const suffix = path.split("/").filter(Boolean).join("/");
  return MEDIA_PUBLIC_BASE + "/" + locale + (suffix ? "/" + suffix : "") + "/";
}

export function mediaLanguageAlternates(path = "") {
  return {
    id: localizedMediaUrl("id", path),
    en: localizedMediaUrl("en", path),
    "x-default": localizedMediaUrl("en", path),
  };
}
