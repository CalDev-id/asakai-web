const origin = "https://asakai.id";
export const organizationId = origin + "/#organization";
export const websiteId = origin + "/#website";
export const mediaOrganizationId = origin + "/media/#organization";

export function brandEntityId(slug) {
  return slug === "media" ? mediaOrganizationId : slug === "merch" ? origin + "/merch/en/#brand" : origin + "/id/brands/" + slug + "/#brand";
}

export function brandEntity(brand, locale, description) {
  const profileUrl = brand.slug === "merch" ? origin + "/merch/en/" : origin + "/id/brands/" + brand.slug + "/";
  const planned = brand.status === "Direncanakan";
  const entity = {
    "@type": brand.slug === "media" ? "NewsMediaOrganization" : "Brand",
    "@id": brandEntityId(brand.slug),
    name: brand.name,
    url: profileUrl,
    description,
    ...(brand.image ? { logo: origin + brand.image } : {}),
    ...(brand.slug === "wibusekai" ? { alternateName: "Wibusekaindo" } : {}),
    ...(!planned && brand.instagram ? { sameAs: [brand.instagram] } : {}),
    ...(!planned && brand.slug === "disbot" ? { sameAs: ["https://disbot.asakai.id/"] } : {}),
  };
  if (brand.slug === "media") {
    entity.parentOrganization = { "@id": organizationId };
    entity.publishingPrinciples = origin + "/media/id/editorial-policy/";
  }
  return entity;
}

export function rootEntities(brands) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "Asakai",
        url: origin + "/",
        description: "An Indonesian anime media and digital ecosystem connecting communities, creativity, and technology.",
        areaServed: { "@type": "Country", name: "Indonesia" },
        knowsAbout: ["Anime", "Manga", "Japanese pop culture", "Digital media", "Online communities"],
        brand: brands.map(brand => ({ "@id": brandEntityId(brand.slug), name: brand.name })),
        subOrganization: { "@id": mediaOrganizationId },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: origin + "/",
        name: "Asakai",
        inLanguage: ["id", "en"],
        publisher: { "@id": organizationId },
      },
    ],
  };
}

export function brandProfileEntities(brand, locale, description) {
  const url = brand.slug === "merch" ? origin + (locale === "id" ? "/merch/id/" : "/merch/en/") : origin + "/" + locale + "/brands/" + brand.slug + "/";
  const entity = brandEntity(brand, locale, description);
  return {
    "@context": "https://schema.org",
    "@graph": [entity, {
      "@type": "WebPage",
      "@id": url + "#webpage",
      url,
      name: brand.name,
      inLanguage: locale,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": entity["@id"] },
    }],
  };
}

export function brandDirectoryEntities(brands, locale, descriptions) {
  const url = origin + "/" + locale + "/brands/";
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...brands.map(brand => brandEntity(brand, locale, descriptions[brand.slug]?.[locale]?.description || brand.desc)),
      {
        "@type": "CollectionPage",
        "@id": url + "#webpage",
        url,
        name: locale === "id" ? "Brand Asakai" : "Our Brands",
        inLanguage: locale,
        isPartOf: { "@id": websiteId },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: brands.map((brand, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: { "@id": brandEntityId(brand.slug) },
            url: brand.slug === "merch" ? origin + (locale === "id" ? "/merch/id/" : "/merch/en/") : origin + "/" + locale + "/brands/" + brand.slug + "/",
          })),
        },
      },
    ],
  };
}

export function serializeEntitySchema(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
