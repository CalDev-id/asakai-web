"use client";
import Link from "next/link";
import {useLanguage} from "./language";

function localizedHref(href, lang) {
  if (typeof href !== "string" || !href.startsWith("/") || href.startsWith("//")) return href;
  const splitAt = href.search(/[?#]/);
  const pathname = splitAt < 0 ? href : href.slice(0, splitAt);
  const suffix = splitAt < 0 ? "" : href.slice(splitAt);
  let path = pathname.replace(/^\/(?:en|id)(?=\/|$)/, "") || "/";
  if (!path.startsWith("/")) path = "/" + path;
  if (path !== "/" && !path.endsWith("/")) path += "/";
  if (path === "/brands/merch/" || path === "/merch/") return (lang === "id" ? "/merch/id/" : "/merch/en/") + suffix;
  return `/${lang}${path}${suffix}`;
}

export default function LocalizedLink({href, ...props}) {
  const {lang} = useLanguage();
  return <Link href={localizedHref(href, lang)} {...props} />;
}
