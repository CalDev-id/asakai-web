import { withMediaSocialMetadata } from "@media/lib/social-metadata";
import type { Metadata } from "next";
import { SearchPage } from "@media/components/search-page";
import { getMediaPublicArticles } from "@media/lib/public-api";
import type { Locale } from "@media/lib/site";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ q?: string }>;

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return withMediaSocialMetadata(locale, "search", { title: locale === "id" ? "Cari Artikel" : "Search Articles", robots: { index: false, follow: true }, alternates: { canonical: null } });
}

export default async function SearchRoute({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale }>;
  searchParams: SearchParams;
}) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const q = (query.q ?? "").slice(0, 100);
  const results = q ? await getMediaPublicArticles(locale, { query: q, limit: 20 }) : [];
  return <SearchPage locale={locale} query={q} results={results} />;
}
