type NewsEntry = { locale: string; slug: string; title: string; publishedAt: string | null };

function xml(value: string) {
  return value.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[char]!));
}

export function buildNewsSitemap(entries: NewsEntry[], now = Date.now()) {
  const cutoff = now - 48 * 60 * 60 * 1000;
  const items = entries.filter(item => {
    const date = Date.parse(item.publishedAt ?? "");
    return (item.locale === "id" || item.locale === "en") && item.slug && item.title.trim() && date >= cutoff && date <= now;
  }).sort((a,b) => Date.parse(b.publishedAt!) - Date.parse(a.publishedAt!)).slice(0, 1000);
  const urls = items.map(item => {
    const loc = "https://asakai.id/media/" + item.locale + "/article/" + encodeURIComponent(item.slug) + "/";
    return "<url><loc>" + xml(loc) + "</loc><news:news><news:publication><news:name>Asakai Media</news:name><news:language>" + item.locale + "</news:language></news:publication><news:publication_date>" + new Date(item.publishedAt!).toISOString() + "</news:publication_date><news:title>" + xml(item.title) + "</news:title></news:news></url>";
  });
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">' + urls.join("") + "</urlset>";
}
