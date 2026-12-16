"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "@media/components/media-link";
import { StoryImage } from "@media/components/news-story";
import type { HomeStory } from "@media/lib/homepage-samples";
import type { Locale } from "@media/lib/site";

export function NewsHeroCarousel({ stories, locale }: { stories: HomeStory[]; locale: Locale }) {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const id = locale === "id";
  if (!stories.length) return null;
  const story = stories[index] ?? stories[0];
  const move = (step: number) => setIndex((current) => (current + step + stories.length) % stories.length);
  return (
    <section className="news-hero-carousel" aria-label={id ? "Carousel berita utama" : "Featured news carousel"}
      aria-roledescription="carousel"
      onTouchStart={(event) => { touchX.current = event.touches[0].clientX; }}
      onTouchEnd={(event) => {
        if (touchX.current === null) return;
        const distance = touchX.current - event.changedTouches[0].clientX;
        if (Math.abs(distance) > 50 && stories.length > 1) move(distance > 0 ? 1 : -1);
        touchX.current = null;
      }}
      onTouchCancel={() => { touchX.current = null; }}>
      <div className="news-hero-slide" key={story.href} aria-live="polite" aria-atomic="true">
        <Link href={story.href} prefetch={false} className="news-lead-link">
          <div className="news-lead-image"><StoryImage story={story} priority={index === 0}
            sizes="(max-width: 820px) 90vw, 740px" /></div>
          <div className="news-lead-shade" aria-hidden="true" />
          <div className="news-lead-copy">
            <div className="news-hero-tags">
              <span className="news-featured-tag">{id ? "UTAMA" : "FEATURED"}</span>
              {story.isSample && <span className="news-hero-sample">{id ? "Contoh" : "Sample"}</span>}
            </div>
            <h2>{story.title}</h2>
            <p>{story.description}</p>
          </div>
        </Link>
      </div>
      {stories.length > 1 && <div className="news-carousel-controls">
        <div className="news-carousel-dots">
          {stories.map((item, i) => <button key={item.href} type="button" onClick={() => setIndex(i)}
            aria-label={(id ? "Berita utama " : "Featured story ") + (i + 1)} aria-current={i === index ? "true" : undefined}>
            <span />
          </button>)}
        </div>
        <div className="news-carousel-arrows">
          <button type="button" onClick={() => move(-1)} aria-label={id ? "Berita sebelumnya" : "Previous story"}><ChevronLeft size={18} /></button>
          <button type="button" onClick={() => move(1)} aria-label={id ? "Berita berikutnya" : "Next story"}><ChevronRight size={18} /></button>
        </div>
      </div>}
    </section>
  );
}
