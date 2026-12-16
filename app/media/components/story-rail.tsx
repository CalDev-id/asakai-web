"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "@media/components/media-link";
import { StoryCard } from "@media/components/news-story";
import type { HomeStory } from "@media/lib/homepage-samples";
import type { Locale } from "@media/lib/site";

export function StoryRail({ stories, locale, title, path }: {
  stories: HomeStory[]; locale: Locale; title: string; path: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const id = locale === "id";
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => { el.removeEventListener("scroll", update); observer.disconnect(); };
  }, []);
  const move = (direction: number) => {
    const el = track.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const card = el.querySelector<HTMLElement>(".news-card");
    el.scrollBy({ left: direction * ((card?.offsetWidth ?? 240) + 16), behavior: reduced ? "auto" : "smooth" });
  };
  return <section className="news-rail" aria-label={title}>
    <div className="news-section-heading">
      <h2 className="news-section-title">{title}</h2>
      <div className="news-rail-actions">
        <Link className="news-more" href={path} prefetch={false}>{id ? "Lihat semua" : "View all"} <ArrowRight size={15} /></Link>
        <button type="button" onClick={() => move(-1)} disabled={edges.start} aria-label={id ? "Geser ke kiri" : "Scroll left"}><ChevronLeft size={18} /></button>
        <button type="button" onClick={() => move(1)} disabled={edges.end} aria-label={id ? "Geser ke kanan" : "Scroll right"}><ChevronRight size={18} /></button>
      </div>
    </div>
    <div className="news-rail-track" ref={track} tabIndex={0} aria-label={title}>
      {stories.map((story) => <StoryCard key={story.href} story={story} locale={locale} compact />)}
    </div>
  </section>;
}
