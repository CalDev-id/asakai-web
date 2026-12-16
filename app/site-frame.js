"use client";

import { usePathname } from "next/navigation";
import { LanguageProvider, T } from "./language";
import LocalizedLink from "./localized-link";
import Header from "./header";
import { SiteMotion } from "./motion";
import { mediaLocale } from "./media-navigation.mjs";
import { useLayoutEffect, useRef } from "react";

const normalizedPath = path => (path || "/").replace(/\/+$/, "") || "/";
const scrollToPageTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });

export default function SiteFrame({ children }) {
  const pathname = usePathname() || "/";
  const isMedia = pathname === "/media" || pathname.startsWith("/media/");
  const pendingMediaPath = useRef(null);

  function onMediaNavigate(target) {
    if (normalizedPath(pathname) === normalizedPath(target)) {
      pendingMediaPath.current = null;
      scrollToPageTop();
    } else {
      pendingMediaPath.current = normalizedPath(target);
    }
  }

  useLayoutEffect(() => {
    if (!pendingMediaPath.current) return;
    if (normalizedPath(pathname) === pendingMediaPath.current) scrollToPageTop();
    pendingMediaPath.current = null;
  }, [pathname]);

  if (isMedia && !mediaLocale(pathname)) return children;

  if (isMedia) {
    return <LanguageProvider><Header onMediaNavigate={onMediaNavigate} />{children}</LanguageProvider>;
  }

  return (
    <LanguageProvider>
      <SiteMotion />
      <Header onMediaNavigate={onMediaNavigate} />
      {children}
      <footer>
        <div className="wrap">
          <div className="foot-main">
            <div className="foot-brand">
              <span className="foot-brand-kicker"><T>OUR ECOSYSTEM</T></span>
              <LocalizedLink href="/" className="wordmark">asakai<span>.</span></LocalizedLink>
              <p><T>Connecting culture, creativity, and technology.</T></p>
            </div>
            <div className="foot-nav">
              <span className="foot-nav-label"><T>EXPLORE</T></span>
              <nav className="foot-links" aria-label="Footer navigation">
                <LocalizedLink href="/brands/"><T>Our Brands</T></LocalizedLink>
                <LocalizedLink href="/about/"><T>About</T></LocalizedLink>
                <LocalizedLink href="/contact/"><T>Contact</T></LocalizedLink>
              </nav>
            </div>
          </div>
          <div className="foot-bottom">
            <small><T>© 2026 Asakai. All rights reserved.</T></small>
            <small><T>Built for digital culture.</T></small>
          </div>
        </div>
      </footer>
    </LanguageProvider>
  );
}
