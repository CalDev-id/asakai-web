import type { Metadata } from "next";
import { localizedMediaUrl, type Locale } from "./site";

export function withMediaSocialMetadata(locale: Locale, path: string, metadata: Metadata): Metadata {
  const title = typeof metadata.title === "string" ? metadata.title : "Asakai Media";
  const description = typeof metadata.description === "string" ? metadata.description : (
    locale === "id" ? "Berita dan ulasan Asakai Media." : "News and reviews from Asakai Media."
  );
  const socialTitle = title.includes("Asakai Media") ? title : title + " | Asakai Media";
  const image = "/brands/asakai-media.webp";
  return {
    ...metadata,
    openGraph: {
      type: "website",
      siteName: "Asakai Media",
      title: socialTitle,
      description,
      url: localizedMediaUrl(locale, path),
      locale: locale === "id" ? "id_ID" : "en_US",
      alternateLocale: [locale === "id" ? "en_US" : "id_ID"],
      images: [{ url: image, width: 1200, height: 1200, alt: "Asakai Media" }],
    },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [image] },
  };
}
