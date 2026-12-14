export const dynamic = "force-static";
import {brands} from "./data";

const BASE = "https://asakai.id";
const pages = ["/", "/about/", "/brands/", "/contact/", ...brands.map(brand => `/brands/${brand.slug}/`)];

export default function sitemap() {
  const lastModified = new Date();
  const locales = ["en", "id"];
  return locales.flatMap(locale =>
    pages.map(path => {
      const localizedUrl = code => `${BASE}/${code}${path}`;
      return {
        url: localizedUrl(locale),
        lastModified,
        changeFrequency: path === "/" ? "weekly" : "monthly",
        priority: path === "/" ? 1 : path === "/brands/" ? 0.9 : path.startsWith("/brands/") ? 0.75 : 0.7,
        alternates: {
          languages: {
            en: localizedUrl("en"),
            id: localizedUrl("id"),
            "x-default": localizedUrl("en")
          }
        }
      };
    })
  );
}
