import type { PublicArticle } from "./content";
import type { CategoryId, Locale } from "./site";

type Copy = { title: string; excerpt: string; heading: string; body: string };
type Example = { slug: string; category: CategoryId; symbol: string; name: Record<Locale, string>; copy: Record<Locale, Copy> };

// Fictional, local examples shown only when the publishing server is unavailable.
const examples: Example[] = [
  {
    slug: "contoh-teaser-anime-fantasi", category: "anime", symbol: "ア",
    name: { id: "Anime", en: "Anime" },
    copy: {
      id: { title: "Contoh teaser anime fantasi diperkenalkan", excerpt: "Teaser fiktif menampilkan dunia petualangan dan karakter utamanya.", heading: "Gambaran teaser", body: "Ini contoh berita untuk tampilan sementara. Dalam cerita rekaan ini, sebuah studio memperkenalkan teaser singkat tentang perjalanan ke negeri fantasi." },
      en: { title: "Sample fantasy anime teaser revealed", excerpt: "A fictional teaser introduces an adventure world and its main character.", heading: "Teaser overview", body: "This fictional example is shown temporarily. In this sample story, a studio introduces a short teaser about a journey through a fantasy realm." },
    },
  },
  {
    slug: "contoh-manga-petualangan", category: "manga", symbol: "漫",
    name: { id: "Manga", en: "Manga" },
    copy: {
      id: { title: "Contoh manga petualangan mengumumkan volume baru", excerpt: "Kabar rekaan tentang volume lanjutan dan sampul karakter baru.", heading: "Tentang volume", body: "Dalam contoh fiktif ini, volume baru melanjutkan perjalanan dua tokoh yang sedang mencari kota tersembunyi." },
      en: { title: "Sample adventure manga announces a new volume", excerpt: "A fictional update on a follow-up volume and its new cover.", heading: "About the volume", body: "In this fictional example, the new volume continues the journey of two characters looking for a hidden city." },
    },
  },
  {
    slug: "contoh-festival-game", category: "gaming", symbol: "RPG",
    name: { id: "Gaming", en: "Gaming" },
    copy: {
      id: { title: "Contoh festival game menyiapkan demo RPG", excerpt: "Acara fiktif menyediakan sesi demo untuk pengunjung.", heading: "Sesi demo", body: "Festival dalam contoh ini menghadirkan demo RPG singkat dan ruang diskusi untuk pemain." },
      en: { title: "Sample game festival prepares an RPG demo", excerpt: "A fictional event offers visitors a short demo session.", heading: "Demo session", body: "The sample festival features a short RPG demo and a discussion space for players." },
    },
  },
  {
    slug: "contoh-siaran-komunitas", category: "vtuber", symbol: "LIVE",
    name: { id: "VTuber", en: "VTuber" },
    copy: {
      id: { title: "Contoh siaran komunitas VTuber diumumkan", excerpt: "Siaran rekaan berisi sesi ngobrol dan permainan bersama.", heading: "Agenda siaran", body: "Dalam skenario contoh ini, kreator virtual mengadakan sesi ngobrol santai dan permainan bersama komunitas." },
      en: { title: "Sample VTuber community stream announced", excerpt: "A fictional broadcast features a chat and community games.", heading: "Stream agenda", body: "In this sample scenario, a virtual creator hosts a relaxed chat and games with the community." },
    },
  },
];

function article(example: Example, locale: Locale): PublicArticle {
  const copy = example.copy[locale];
  return {
    slug: example.slug, categoryId: example.category, categoryName: example.name[locale],
    readMinutes: 1, symbol: example.symbol, featured: example.category === "anime",
    title: copy.title, excerpt: copy.excerpt,
    sections: [{ heading: copy.heading, paragraphs: [copy.body] }],
    isSample: true, isNews: true, sources: [],
    authorName: locale === "id" ? "Contoh Asakai Media" : "Asakai Media Sample",
  };
}

export function offlineNews(locale: Locale, options: { category?: CategoryId; query?: string; limit?: number } = {}) {
  const q = (options.query || "").trim().slice(0, 100).toLocaleLowerCase(locale);
  let rows = examples.map(item => article(item, locale));
  if (options.category) rows = rows.filter(item => item.categoryId === options.category);
  if (q) rows = rows.filter(item => (item.title + " " + item.excerpt).toLocaleLowerCase(locale).includes(q));
  const limit = Number.isFinite(options.limit) ? Math.max(1, Math.min(50, Math.floor(options.limit!))) : 50;
  return rows.slice(0, limit);
}

export function offlineArticle(locale: Locale, slug: string) {
  const rows = offlineNews(locale);
  const item = rows.find(row => row.slug === slug);
  if (!item) return null;
  return { article: item, related: rows.filter(row => row.slug !== slug).slice(0, 2), alternates: undefined };
}
