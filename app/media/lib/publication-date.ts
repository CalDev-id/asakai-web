import type { Locale } from "./site";

export function formatPublicationDate(value: string | undefined, locale: Locale): string {
  if (!value || !Number.isFinite(Date.parse(value))) return "";
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(value);
  return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-GB", {
    dateStyle: "medium", timeZone: dateOnly ? "UTC" : "Asia/Jakarta",
  }).format(new Date(value));
}
