import type { ReactNode } from "react";
import { brands } from "../../data";
import { brandSeoContent } from "../../brand-content";
import { brandEntity, serializeEntitySchema } from "../../entity-schema";
import { notFound } from "next/navigation";
import { PublicShell } from "@media/components/public-shell";
import type { Locale } from "@media/lib/site";

export const revalidate = 300;
export const dynamicParams = true;

export function generateStaticParams() {
  return [{ locale: "id" }, { locale: "en" }];
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "id" && locale !== "en") notFound();
  const media = brands.find(brand => brand.slug === "media")!;
  const entity = brandEntity(media, locale, brandSeoContent.media[locale].description);
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeEntitySchema({ "@context": "https://schema.org", ...entity }) }} />
    <PublicShell locale={locale as Locale}>{children}</PublicShell>
  </>;
}
