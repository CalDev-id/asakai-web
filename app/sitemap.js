export const dynamic = "force-static";
import {brands} from "./data";

const BASE = "https://asakai.id";
const pages = ["/", "/about/", "/brands/", "/contact/", ...brands.map(brand => `/brands/${brand.slug}/`)];

export default function sitemap() {
  const lastModified = new Date("2026-12-14T00:00:00.000Z");
  return ["en", "id"].flatMap(locale =>
    pages.map(path => ({
      url: `${BASE}/${locale}${path === "/" ? "/" : path}`,
      lastModified,
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: path === "/" ? 1 : path === "/brands/" ? 0.9 : 0.7
    }))
  );
}
