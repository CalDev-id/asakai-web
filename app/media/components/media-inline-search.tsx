"use client";

import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import Link from "@media/components/media-link";
import type { Locale } from "@media/lib/site";

type SearchItem = { title: string; categoryName: string; href: string; isSample?: boolean };
type Sample = SearchItem & { description: string };
type SearchState = { query: string; status: "loading" | "ready" | "error"; items: SearchItem[] };

export function MediaInlineSearch({ locale, samples }: { locale: Locale; samples: Sample[] }) {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [state, setState] = useState<SearchState>({ query: "", status: "ready", items: [] });
  const input = useRef<HTMLInputElement>(null);
  const query = value.trim().slice(0, 100);
  const showResults = focused && query.length >= 2;
  const current = state.query === query ? state : undefined;
  const sampleMatches = query.length >= 2 ? samples.filter((item) =>
    (item.title + " " + item.description + " " + item.categoryName).toLocaleLowerCase(locale).includes(query.toLocaleLowerCase(locale))
  ).map((item) => ({ ...item, isSample: true })) : [];
  const items: SearchItem[] = [...(current?.items ?? []), ...sampleMatches];
  const id = locale === "id";

  useEffect(() => {
    if (!focused || query.length < 2) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setState({ query, status: "loading", items: [] });
      try {
        const params = new URLSearchParams({ locale, q: query });
        const response = await fetch("/api/media/search?" + params.toString(), { signal: controller.signal });
        if (!response.ok) throw new Error("Search unavailable");
        const result = await response.json() as { items: SearchItem[] };
        if (!controller.signal.aborted) setState({ query, status: "ready", items: result.items });
      } catch {
        if (!controller.signal.aborted) setState({ query, status: "error", items: [] });
      }
    }, 350);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [focused, locale, query]);

  return <div className="media-inline-search"
    onFocus={() => setFocused(true)}
    onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
    }}
    onKeyDown={(event) => {
      if (event.key === "Escape") {
        setFocused(false);
        input.current?.blur();
      }
    }}>
    <form className="media-inline-search-field" role="search" onSubmit={(event) => {
      event.preventDefault();
      input.current?.focus();
    }}>
      <input ref={input} type="search" value={value} maxLength={100} autoComplete="off"
        placeholder={id ? "Cari anime, berita..." : "Search anime, news..."}
        aria-label={id ? "Cari artikel" : "Search articles"}
        aria-controls={showResults ? "media-search-results" : undefined}
        onChange={(event) => setValue(event.target.value)} />
      {value && <button type="button" aria-label={id ? "Hapus pencarian" : "Clear search"}
        onClick={() => { setValue(""); input.current?.focus(); }}><X size={15} aria-hidden="true" /></button>}
      <button type="submit" className="media-inline-search-submit" aria-label={id ? "Cari" : "Search"}>
        <Search size={20} strokeWidth={1.8} aria-hidden="true" />
      </button>
    </form>
    {showResults && <div className="media-inline-search-results" id="media-search-results">
      <p className="media-inline-search-status" role="status" aria-live="polite">
        {!current || current.status === "loading" ? (id ? "Mencari..." : "Searching...")
          : current.status === "error" ? (id ? "Pencarian artikel sedang bermasalah." : "Article search is temporarily unavailable.")
          : items.length ? (id ? "Hasil pencarian" : "Search results")
          : (id ? "Tidak ada artikel yang cocok." : "No matching articles.")}
      </p>
      {items.length > 0 && <ul>
        {items.map((item) => <li key={item.href}>
          <Link href={item.href} prefetch={false} onClick={() => { setFocused(false); setValue(""); }}>
            <span>{item.categoryName}{item.isSample ? (id ? " · Contoh" : " · Sample") : ""}</span><strong>{item.title}</strong>
          </Link>
        </li>)}
      </ul>}
    </div>}
  </div>;
}
