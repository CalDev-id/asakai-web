"use client";

import Link from "next/link";
import { LanguageToggle, useLanguage } from "./language";
import LocalizedLink from "./localized-link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./theme";
import { mediaHref, mediaLocale, mediaSections } from "./media-navigation.mjs";

const links = [["/", "Home"], ["media", "Asakai Media"], ["/brands/", "Our Brands"], ["/about/", "About"], ["/contact/", "Contact"]];

function Chevron() {
  return <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>;
}

function MediaCategories({ lang, pathname, open, id, onNavigate, listRef }) {
  const items = [...mediaSections, { path: "search", id: "Cari artikel", en: "Search articles" }];
  return <div id={id} className="media-nav-panel" hidden={!open} ref={listRef}>
    {items.map(item => {
      const href = mediaHref(lang, item.path);
      const active = (pathname || "").replace(/\/+$/, "") === href.replace(/\/+$/, "");
      return <Link key={item.path} href={href} prefetch={false} className={active ? "is-current" : ""} aria-current={active ? "page" : undefined} onClick={onNavigate}>{item[lang]}</Link>;
    })}
  </div>;
}

export default function Header() {
  const pathname = usePathname();
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [mobileMediaOpen, setMobileMediaOpen] = useState(false);
  const menuButton = useRef(null), headerRef = useRef(null);
  const mediaGroup = useRef(null), mediaButton = useRef(null), mobileMediaButton = useRef(null);
  const mediaList = useRef(null), focusFirst = useRef(false);
  const routePath = (pathname || "/").replace(/^\/(?:en|id)(?=\/|$)/, "") || "/";
  const inMedia = Boolean(mediaLocale(pathname));
  const current = href => href === "media" ? inMedia : href === "/" ? routePath === "/" : routePath === href.slice(0, -1) || routePath.startsWith(href);
  const closeAll = () => { setOpen(false); setMediaOpen(false); setMobileMediaOpen(false); };
  const categoryLabel = lang === "id" ? "Kategori Asakai Media" : "Asakai Media categories";

  useEffect(() => { closeAll(); }, [pathname]);
  useEffect(() => {
    if (focusFirst.current && mediaOpen) {
      mediaList.current?.querySelector("a")?.focus();
      focusFirst.current = false;
    }
  }, [mediaOpen]);
  useEffect(() => {
    if (!open && !mediaOpen) return;
    function onKey(e) {
      if (e.key !== "Escape") return;
      if (mediaOpen) { e.preventDefault(); setMediaOpen(false); mediaButton.current?.focus(); }
      else if (mobileMediaOpen) { e.preventDefault(); setMobileMediaOpen(false); mobileMediaButton.current?.focus(); }
      else if (open) { e.preventDefault(); closeAll(); menuButton.current?.focus(); }
    }
    function onOutside(e) {
      if (!headerRef.current?.contains(e.target)) closeAll();
      else if (!mediaGroup.current?.contains(e.target)) setMediaOpen(false);
    }
    const breakpoint = window.matchMedia("(min-width: 901px)");
    const onResize = () => { setMediaOpen(false); setMobileMediaOpen(false); if (breakpoint.matches) setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    breakpoint.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      breakpoint.removeEventListener("change", onResize);
    };
  }, [open, mediaOpen, mobileMediaOpen]);

  function mediaKey(e) {
    if (e.key !== "ArrowDown" || e.target.closest(".media-nav-panel")) return;
    e.preventDefault();
    if (mediaOpen) mediaList.current?.querySelector("a")?.focus();
    else { focusFirst.current = true; setMediaOpen(true); }
  }

  return <header className="header site-header" ref={headerRef}>
    <div className="nav wrap">
      <LocalizedLink href="/" className="wordmark" aria-label={t("Asakai home")} onClick={closeAll}>asakai<span>.</span></LocalizedLink>
      <nav className="desktop-nav" aria-label={t("Main navigation")}>
        {links.map(([href, label]) => href === "media" ? (
          <div className="media-nav" key={href} ref={mediaGroup} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setMediaOpen(false); }} onKeyDown={mediaKey}>
            <Link href={mediaHref(lang)} className={"nav-link" + (current(href) ? " is-current" : "")} aria-current={current(href) ? "true" : undefined} onClick={closeAll}>Asakai Media</Link>
            <button ref={mediaButton} className="media-nav-trigger" type="button" aria-label={categoryLabel} aria-expanded={mediaOpen} aria-controls="desktop-media-categories" onClick={() => setMediaOpen(v => !v)}><Chevron /></button>
            <MediaCategories lang={lang} pathname={pathname} open={mediaOpen} id="desktop-media-categories" onNavigate={closeAll} listRef={mediaList} />
          </div>
        ) : <LocalizedLink key={href} href={href} className={"nav-link" + (current(href) ? " is-current" : "")} aria-current={current(href) ? "page" : undefined} onClick={closeAll}>{t(label)}</LocalizedLink>)}
      </nav>
      <div className="nav-actions">
        <LanguageToggle /><ThemeToggle />
        <LocalizedLink className="pill primary nav-cta" href="/contact/" onClick={closeAll}>{t("Get in Touch")} <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12l8-8M5 4h7v7" /></svg></LocalizedLink>
        <button ref={menuButton} className="mobile-menu-toggle" type="button" aria-label={t(open ? "Close menu" : "Open menu")} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => { setOpen(v => !v); setMobileMediaOpen(false); }}><span /><span /></button>
      </div>
    </div>
    <div className="mobile-navigation" id="mobile-navigation" hidden={!open}>
      <nav aria-label={t("Mobile navigation")}>
        {links.map(([href, label]) => href === "media" ? (
          <div className="mobile-media-nav" key={href}>
            <div className="mobile-media-row">
              <Link href={mediaHref(lang)} className={"mobile-nav-link" + (current(href) ? " is-current" : "")} aria-current={current(href) ? "true" : undefined} onClick={closeAll}>Asakai Media</Link>
              <button ref={mobileMediaButton} className="media-nav-trigger" type="button" aria-label={categoryLabel} aria-expanded={mobileMediaOpen} aria-controls="mobile-media-categories" onClick={() => setMobileMediaOpen(v => !v)}><Chevron /></button>
            </div>
            <MediaCategories lang={lang} pathname={pathname} open={mobileMediaOpen} id="mobile-media-categories" onNavigate={closeAll} />
          </div>
        ) : <LocalizedLink key={href} href={href} className={"mobile-nav-link" + (current(href) ? " is-current" : "")} aria-current={current(href) ? "page" : undefined} onClick={closeAll}>{t(label)}<span aria-hidden="true">↗</span></LocalizedLink>)}
      </nav>
      <LocalizedLink href="/contact/" className="pill primary" onClick={closeAll}>{t("Get in Touch")} <span aria-hidden="true">↗</span></LocalizedLink>
    </div>
  </header>;
}
