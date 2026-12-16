"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Link from "@media/components/media-link";
import { StoryImage } from "@media/components/news-story";
import type { HomeStory } from "@media/lib/homepage-samples";
import type { Locale } from "@media/lib/site";

const ROTATION_MS = 8000;

export function NewsHeroCarousel({ stories, locale }: { stories: HomeStory[]; locale: Locale }) {
  const [slide, setSlide] = useState({ index: 0, direction: "forward" as "forward" | "backward" });
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = stories.length;
  const index = count ? slide.index % count : 0;
  const id = locale === "id";

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = () => { if (motion.matches) setPlaying(false); };
    const onVisibilityChange = () => setHidden(document.hidden);
    onMotionChange();
    onVisibilityChange();
    motion.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      motion.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (!playing || hovered || hidden || count < 2) return;
    const timer = window.setTimeout(() => {
      setSlide((current) => ({ index: (current.index + 1) % count, direction: "forward" }));
    }, ROTATION_MS);
    return () => window.clearTimeout(timer);
  }, [playing, hovered, hidden, count, index]);

  if (!count) return null;
  const story = stories[index];
  const move = (step: number) => setSlide((current) => ({
    index: (current.index + step + count) % count,
    direction: step < 0 ? "backward" : "forward",
  }));
  return (
    <section className="news-hero-carousel" aria-label={id ? "Carousel berita utama" : "Featured news carousel"}
      aria-roledescription="carousel"
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }}
      onFocusCapture={(event) => { if (event.target.matches(":focus-visible")) setPlaying(false); }}
      onTouchStart={(event) => { touchX.current = event.touches[0].clientX; }}
      onTouchEnd={(event) => {
        if (touchX.current === null) return;
        const distance = touchX.current - event.changedTouches[0].clientX;
        if (Math.abs(distance) > 50 && count > 1) move(distance > 0 ? 1 : -1);
        touchX.current = null;
      }}
      onTouchCancel={() => { touchX.current = null; }}>
      <div className="news-hero-slide" key={story.href} data-direction={slide.direction}
        role="group" aria-roledescription="slide" aria-label={(index + 1) + " / " + count}
        aria-live={playing ? "off" : "polite"} aria-atomic="true">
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
      {count > 1 && <div className="news-carousel-controls">
        <div className="news-carousel-dots">
          {stories.map((item, i) => <button key={item.href} type="button"
            onClick={() => setSlide({ index: i, direction: i < index ? "backward" : "forward" })}
            aria-label={(id ? "Berita utama " : "Featured story ") + (i + 1)} aria-current={i === index ? "true" : undefined}>
            <span />
          </button>)}
        </div>
        <div className="news-carousel-arrows">
          <button type="button" onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? (id ? "Jeda carousel" : "Pause carousel") : (id ? "Putar carousel" : "Play carousel")}
            title={playing ? (id ? "Jeda carousel" : "Pause carousel") : (id ? "Putar carousel" : "Play carousel")}>
            {playing ? <Pause size={15} /> : <Play size={15} />}
          </button>
          <button type="button" onClick={() => move(-1)} aria-label={id ? "Berita sebelumnya" : "Previous story"}><ChevronLeft size={18} /></button>
          <button type="button" onClick={() => move(1)} aria-label={id ? "Berita berikutnya" : "Next story"}><ChevronRight size={18} /></button>
        </div>
      </div>}
    </section>
  );
}
