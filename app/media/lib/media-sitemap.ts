type Entry = {
  postId: string;
  locale: string;
  slug: string;
  updatedAt?: string;
  categoryKey: string;
};

type Page = { url: string; modified?: string; languages?: Record<string, string> };

const base = "https://asakai.id/media/";
const categories = new Set(["anime", "manga", "gaming", "vtuber", "culture"]);
const locales = ["id", "en"];

function url(locale: string, path = "") {
  return base + locale + "/" + (path ? path + "/" : "");
}

function languages(id?: string, en?: string) {
  return id && en ? { id, en, "x-default": en } : undefined;
}

function escapeXml(value: string) {
  return value.replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;",
  }[char]!));
}

// Entries come from the published, non-sample sitemap endpoint.
export function buildMediaSitemap(entries: Entry[]) {
  const valid = entries.filter(entry => locales.includes(entry.locale) && entry.slug && entry.postId);
  const present = new Set(valid.map(entry => entry.locale));
  const categoryLocales = new Set(valid.map(entry => entry.locale + ":" + entry.categoryKey));
  const posts = new Map<string, Record<string, string>>();
  for (const entry of valid) {
    const group = posts.get(entry.postId) ?? {};
    group[entry.locale] = url(entry.locale, "article/" + encodeURIComponent(entry.slug));
    posts.set(entry.postId, group);
  }

  const pages: Page[] = [];
  for (const locale of locales) {
    if (!present.has(locale)) continue;
    for (const path of ["", "news"]) {
      pages.push({
        url: url(locale, path),
        languages: languages(present.has("id") ? url("id", path) : undefined, present.has("en") ? url("en", path) : undefined),
      });
    }
    for (const category of categories) {
      if (!categoryLocales.has(locale + ":" + category)) continue;
      pages.push({
        url: url(locale, category),
        languages: languages(
          categoryLocales.has("id:" + category) ? url("id", category) : undefined,
          categoryLocales.has("en:" + category) ? url("en", category) : undefined,
        ),
      });
    }
  }
  for (const entry of valid) {
    const group = posts.get(entry.postId)!;
    const date = entry.updatedAt ? Date.parse(entry.updatedAt) : NaN;
    pages.push({
      url: group[entry.locale],
      ...(Number.isFinite(date) ? { modified: new Date(date).toISOString() } : {}),
      languages: languages(group.id, group.en),
    });
  }
  const seen = new Set<string>();
  const rows = pages.filter(page => {
    if (seen.has(page.url)) return false;
    seen.add(page.url);
    return true;
  }).map(page => {
    const alternates = Object.entries(page.languages ?? {}).map(([lang, href]) =>
      '<xhtml:link rel="alternate" hreflang="' + lang + '" href="' + escapeXml(href) + '"/>',
    ).join("");
    return "<url><loc>" + escapeXml(page.url) + "</loc>" +
      (page.modified ? "<lastmod>" + page.modified + "</lastmod>" : "") + alternates + "</url>";
  });
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' +
    rows.join("") + "</urlset>";
}
