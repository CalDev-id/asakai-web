import { brands } from "./data";

const BASE = "https://asakai.id";
const locales = ["id", "en"];
const corporatePages = ["/", "/about/", "/brands/", "/contact/", ...brands.filter((brand) => brand.slug !== "merch").map((brand) => "/brands/" + brand.slug + "/")];
const mediaPages = ["about", "contact", "editorial-policy", "privacy-policy"];

function corporateUrl(locale, path) {
  return BASE + "/" + locale + (path === "/" ? "/" : path);
}

function mediaUrl(locale, path) {
  return BASE + "/media/" + locale + "/" + path + "/";
}

function alternates(urlForPath, path) {
  return { languages: {
    id: urlForPath("id", path),
    en: urlForPath("en", path),
    "x-default": urlForPath("en", path),
  } };
}

// Keep the main site sitemap available when the publishing server is offline.
export default function sitemap() {
  return [
    ...locales.flatMap((locale) => corporatePages.map((path) => ({
      url: corporateUrl(locale, path),
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: path === "/" ? 1 : path === "/brands/" ? 0.9 : 0.7,
      alternates: alternates(corporateUrl, path),
    }))),
    ...["/merch/en/", "/merch/id/"].map((path) => ({
      url: BASE + path, changeFrequency: "monthly", priority: 0.7,
      alternates: { languages: { en: BASE + "/merch/en/", id: BASE + "/merch/id/", "x-default": BASE + "/merch/en/" } },
    })),
    ...locales.flatMap((locale) => mediaPages.map((path) => ({
      url: mediaUrl(locale, path),
      changeFrequency: "monthly",
      priority: 0.5,
      alternates: alternates(mediaUrl, path),
    }))),
  ];
}
