export function mediaLocale(path) {
  return path?.match(/^\/media\/(id|en)(?:\/|$)/)?.[1] ?? null;
}

export function mediaHref(locale, section = "") {
  return "/media/" + locale + "/" + (section ? section.replace(/^\/+|\/+$/g, "") + "/" : "");
}

export function mediaLanguagePath(path, locale, alternateHref) {
  if (!mediaLocale(path)) return null;
  const tail = path.replace(/^\/media\/(?:id|en)\/?/, "").replace(/\/+$/, "");
  if (tail === "article" || tail.startsWith("article/")) {
    try {
      const url = new URL(alternateHref, "https://asakai.id");
      if (alternateHref && url.origin === "https://asakai.id" && url.pathname.startsWith("/media/" + locale + "/article/")) return url.pathname;
    } catch {}
    return mediaHref(locale);
  }
  return mediaHref(locale, tail);
}
