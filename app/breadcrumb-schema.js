export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, url }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: url,
    })),
  };
}

export function serializeBreadcrumb(items) {
  return JSON.stringify(breadcrumbSchema(items)).replace(/</g, "\\u003c");
}
