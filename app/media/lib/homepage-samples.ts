import type { PublicArticleSummary } from "./content";
import type { CategoryId, Locale } from "./site";

// Curated display examples. These records never enter the publishing API.
const samples = [
  {"slug":"apothecary","title":{"id":"The Apothecary Diaries hadirkan video musik untuk lagu Kenshi Yonezu","en":"The Apothecary Diaries releases music video for Kenshi Yonezu’s song"},"description":{"id":"Video musik untuk film The Apothecary Diaries menampilkan lagu tema karya Kenshi Yonezu.","en":"A music video accompanies the film’s theme song by Kenshi Yonezu."},"date":"2026-12-14","sourceUrl":"https://animecorner.me/the-apothecary-diaries-movie-gets-anime-music-video-for-kenshi-yonezus-theme-song/","categoryId":"anime"},
  {"slug":"haikyu","title":{"id":"Haikyu!! perlihatkan visual teaser film kedua jelang Jump Festa","en":"Haikyu!! shares a teaser visual for its second film ahead of Jump Festa"},"description":{"id":"Visual baru memperlihatkan Karasuno dan Kamomedai menjelang Jump Festa 2027.","en":"The new visual features Karasuno and Kamomedai ahead of Jump Festa 2027."},"date":"2026-12-15","sourceUrl":"https://animecorner.me/haikyu-movie-2-reveals-new-teaser-visual-featuring-karasuno-and-kamomedai-ahead-of-jump-festa-2027/","categoryId":"anime"},
  {"slug":"vigilantes","title":{"id":"My Hero Academia: Vigilantes tampilkan visual masa lalu Aizawa","en":"My Hero Academia: Vigilantes reveals a new visual of Aizawa’s past"},"description":{"id":"Visual alternatif menyoroti Aizawa dalam alur masa sekolahnya.","en":"An alternate visual highlights Aizawa during the school-days arc."},"date":"2026-12-16","sourceUrl":"https://animecorner.me/my-hero-academia-vigilantes-reveals-new-aizawa-school-days-arc-alternative-visual-mirroring-his-past/","categoryId":"anime"},
  {"slug":"digimon","title":{"id":"Digimon: Crest Azul ungkap trailer pertama dan jadwal April 2027","en":"Digimon: Crest Azul reveals first trailer and April 2027 premiere"},"description":{"id":"Trailer perdana memperkenalkan pemeran dan staf anime Digimon terbaru.","en":"The first trailer introduces the cast and staff of the new Digimon anime."},"date":"2026-12-15","sourceUrl":"https://animecorner.me/new-digimon-anime-reveals-first-trailer-visual-staff-and-cast-ahead-of-april-2027-premiere/","categoryId":"anime"},
  {"slug":"demon-slayer","title":{"id":"Game mobile pertama Demon Slayer dijadwalkan musim semi 2027","en":"Demon Slayer’s first mobile game is planned for spring 2027"},"description":{"id":"Trailer dan cuplikan permainan memperkenalkan gim mobile Demon Slayer.","en":"A trailer and gameplay footage introduce the Demon Slayer mobile game."},"date":"2026-12-15","sourceUrl":"https://animecorner.me/demon-slayer-announces-first-mobile-game-for-spring-2027-reveals-trailer-and-gameplay/","categoryId":"gaming"},
  {"slug":"girl-meets-rock","title":{"id":"Manga Girl Meets Rock! diadaptasi menjadi anime TV","en":"Girl Meets Rock! gets a TV anime adaptation"},"description":{"id":"A-1 Pictures dan Psyde Kick Studio terlibat dalam produksi adaptasinya.","en":"A-1 Pictures and Psyde Kick Studio are involved in the adaptation."},"date":"2026-12-12","sourceUrl":"https://animecorner.me/girl-meets-rock-anime-adaptation-by-a-1-pictures-psyde-kick-studio-announced/","categoryId":"manga"},
  {"slug":"witch","title":{"id":"Witch on the Holy Night konfirmasi film dua bagian dan pengisi suara Inggris","en":"Witch on the Holy Night confirms two films and English dub cast"},"description":{"id":"Film ini diumumkan sebagai seri dua bagian dengan informasi pengisi suara versi Inggris.","en":"The film is confirmed as a two-part series, with English dub casting details."},"date":"2026-12-12","sourceUrl":"https://animecorner.me/witch-on-the-holy-night-reveals-english-dub-cast-and-trailer-confirmed-as-two-part-movie-series/","categoryId":"anime"},
  {"slug":"spring-storm","title":{"id":"Spring Storm and Monster mendapat adaptasi anime TV pada 2027","en":"Spring Storm and Monster gets a TV anime in 2027"},"description":{"id":"Pengumuman adaptasi disertai trailer, visual, dan informasi pemeran.","en":"The adaptation announcement includes a trailer, visual and cast details."},"date":"2026-12-14","sourceUrl":"https://animecorner.me/spring-storm-and-monster-gets-tv-anime-adaptation-for-2027-reveals-trailer-visual-and-cast/","categoryId":"anime"},
  {"slug":"winter-lineup","title":{"id":"Crunchyroll umumkan lebih dari 50 judul anime musim dingin 2027","en":"Crunchyroll announces over 50 winter 2027 anime titles"},"description":{"id":"Daftar musim dingin mencakup judul baru dan sejumlah seri yang kembali.","en":"The winter lineup includes new titles and returning series."},"date":"2026-12-15","sourceUrl":"https://animecorner.me/crunchyroll-announces-winter-2027-anime-lineup-featuring-over-50-new-and-returning-titles/","categoryId":"anime"},
  {"slug":"love-live","title":{"id":"Love Live! Nijigasaki ungkap trailer utama film babak akhir","en":"Love Live! Nijigasaki reveals final chapter movie trailer"},"description":{"id":"Trailer memperkenalkan film babak akhir klub idol SMA Nijigasaki.","en":"The trailer introduces the Nijigasaki High School Idol Club’s final chapter film."},"date":"2026-12-15","sourceUrl":"https://animecorner.me/love-live-nijigasaki-high-school-idol-club-final-chapter-movie-reveals-main-trailer/","categoryId":"anime"},
  {"slug":"cat-dragon","title":{"id":"The Cat and the Dragon musim kedua hadirkan trailer dan pengisi suara baru","en":"The Cat and the Dragon season 2 reveals trailer and new cast"},"description":{"id":"Musim kedua mengungkap trailer, lagu penutup, dan tambahan pemeran.","en":"Season 2 reveals a trailer, ending song and additional cast."},"date":"2026-12-12","sourceUrl":"https://animecorner.me/the-cat-and-the-dragon-season-2-reveals-new-trailer-ending-song-additional-cast/","categoryId":"anime"},
  {"slug":"jump-award","title":{"id":"Kreator Sakamoto Days gambar karakter untuk penghargaan manga Shonen Jump","en":"Sakamoto Days creator draws characters for Shonen Jump manga award"},"description":{"id":"Ilustrasi baru menampilkan Ichigo, Deku, Asta, dan Yuji untuk penghargaan manga.","en":"A new illustration features Ichigo, Deku, Asta and Yuji for the manga award."},"date":"2026-12-15","sourceUrl":"https://animecorner.me/sakamoto-days-creator-draws-ichigo-deku-asta-and-yuji-for-new-shonen-jump-battle-manga-award/","categoryId":"manga"},
] as const;

export type HomeStory = {
  slug: string; title: string; description: string; categoryId: string; categoryName: string;
  image?: string; imageAlt: string; href: string; date?: string; authorName?: string; readMinutes?: number; isSample: boolean;
};

export function getHomepageSample(locale: Locale, slug: string) {
  const sample = samples.find((item) => item.slug === slug);
  return sample ? { ...sample, title: sample.title[locale], description: sample.description[locale] } : undefined;
}

export function getHomeStories(articles: PublicArticleSummary[], locale: Locale, limit = 12): HomeStory[] {
  const real = articles.filter((article) => !article.isSample);
  const featured = real.find((article) => article.featured);
  const ordered = featured ? [featured, ...real.filter((article) => article.slug !== featured.slug)] : real;
  const published: HomeStory[] = ordered.map((article) => ({
    slug: article.slug, title: article.title, description: article.excerpt,
    categoryId: article.categoryId, categoryName: article.categoryName,
    image: article.featuredImageUrl, imageAlt: article.featuredImageAlt ?? article.title,
    href: "/" + locale + "/article/" + article.slug, readMinutes: article.readMinutes, isSample: false,
    date: article.publishedAt && /^\d{4}-\d{2}-\d{2}/.test(article.publishedAt) && Number.isFinite(Date.parse(article.publishedAt))
      ? article.publishedAt.slice(0, 10) : undefined,
    authorName: article.authorName,
  }));
  const example: HomeStory[] = samples.map((sample) => ({
    slug: sample.slug, title: sample.title[locale], description: sample.description[locale],
    categoryId: sample.categoryId,
    categoryName: sample.categoryId === "gaming" ? "Gaming" : sample.categoryId === "manga" ? "Manga" : "Anime",
    image: "/media-news-samples/" + sample.slug + ".webp", imageAlt: sample.title[locale],
    href: "/" + locale + "/preview/" + sample.slug, date: sample.date, isSample: true,
  }));
  // Fill only the initial preview slots when the publication has little content.
  if (published.length >= 12) return published.slice(0, limit);
  return [...published, ...example.slice(0, 12 - published.length)].slice(0, limit);
}

// Keep category previews within their own channel and prefer published articles.
export function getCategoryStories(articles: PublicArticleSummary[], locale: Locale, category: CategoryId | "news"): HomeStory[] {
  const matching = category === "news" ? articles : articles.filter((article) => article.categoryId === category);
  const published = matching.filter((article) => !article.isSample);
  if (published.length) return getHomeStories(published, locale, published.length);
  const previews = getHomeStories([], locale).filter((story) => category === "news" || story.categoryId === category);
  if (previews.length) return previews;
  return matching.filter((article) => article.isSample).map((article) => ({
    slug: article.slug, title: article.title, description: article.excerpt,
    categoryId: article.categoryId, categoryName: article.categoryName,
    image: article.featuredImageUrl, imageAlt: article.featuredImageAlt ?? article.title,
    href: "/" + locale + "/article/" + article.slug, readMinutes: article.readMinutes, isSample: true,
  }));
}
