"use client";

import Link from "next/link";
import { LanguageToggle, useLanguage } from "./language";
import LocalizedLink from "./localized-link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./theme";
import { mediaHref, mediaLocale } from "./media-navigation.mjs";

const links = [["/", "Home"], ["media", "Media"], ["/brands/", "Our Brands"], ["/about/", "About"], ["/contact/", "Contact"]];

export default function Header({ onMediaNavigate }) {
  const pathname = usePathname();
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null), headerRef = useRef(null);
  const routePath = (pathname || "/").replace(/^\/(?:en|id)(?=\/|$)/, "") || "/";
  const current = href => href === "media" ? Boolean(mediaLocale(pathname)) : href === "/" ? routePath === "/" : routePath === href.slice(0, -1) || routePath.startsWith(href);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    function onKey(e) { if (e.key === "Escape") { setOpen(false); menuButton.current?.focus(); } }
    function onOutside(e) { if (!headerRef.current?.contains(e.target)) setOpen(false); }
    const breakpoint = window.matchMedia("(min-width: 901px)");
    const onResize = () => { if (breakpoint.matches) setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    breakpoint.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      breakpoint.removeEventListener("change", onResize);
    };
  }, [open]);

  function navLink([href, label], mobile) {
    const className = (mobile ? "mobile-nav-link" : "nav-link") + (current(href) ? " is-current" : "");
    const props = { className, "aria-current": current(href) ? (href === "media" ? "true" : "page") : undefined, onClick: () => setOpen(false) };
    const content = <>{t(label)}{mobile && <span aria-hidden="true">↗</span>}</>;
    return href === "media"
      ? <Link key={href} {...props} href={mediaHref(lang)} scroll={false} onNavigate={() => onMediaNavigate?.(mediaHref(lang))}>{content}</Link>
      : <LocalizedLink key={href} {...props} href={href}>{content}</LocalizedLink>;
  }

  return <header className="header site-header" ref={headerRef}>
    <div className="nav wrap">
      <LocalizedLink href="/" className="wordmark" aria-label={t("Asakai home")} onClick={() => setOpen(false)}>asakai<span>.</span></LocalizedLink>
      <nav className="desktop-nav" aria-label={t("Main navigation")}>{links.map(item => navLink(item, false))}</nav>
      <div className="nav-actions">
        <LanguageToggle /><ThemeToggle />
        <LocalizedLink className="pill primary nav-cta" href="/contact/" onClick={() => setOpen(false)}>{t("Get in Touch")} <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12l8-8M5 4h7v7"/></svg></LocalizedLink>
        <button ref={menuButton} className="mobile-menu-toggle" type="button" aria-label={t(open ? "Close menu" : "Open menu")} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(v => !v)}><span/><span/></button>
      </div>
    </div>
    <div className="mobile-navigation" id="mobile-navigation" hidden={!open}>
      <nav aria-label={t("Mobile navigation")}>{links.map(item => navLink(item, true))}</nav>
      <LocalizedLink href="/contact/" className="pill primary" onClick={() => setOpen(false)}>{t("Get in Touch")} <span aria-hidden="true">↗</span></LocalizedLink>
    </div>
  </header>;
}
