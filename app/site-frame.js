"use client";

import { usePathname } from "next/navigation";
import { LanguageProvider, T } from "./language";
import LocalizedLink from "./localized-link";
import Header from "./header";
import { SiteMotion } from "./motion";
import { mediaLocale } from "./media-navigation.mjs";

export default function SiteFrame({ children }) {
  const pathname = usePathname() || "/";
  const isMedia = pathname === "/media" || pathname.startsWith("/media/");

  if (isMedia && !mediaLocale(pathname)) return children;

  if (isMedia) {
    return <LanguageProvider><Header />{children}</LanguageProvider>;
  }

  return (
    <LanguageProvider>
      <SiteMotion />
      <Header />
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
