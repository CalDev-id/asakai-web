"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

const measurementId = "G-40VJSEDETB";

import { isPublicAnalyticsPath } from "./analytics-path.mjs";

export default function SiteAnalytics() {
  const pathname = usePathname();
  const enabled = isPublicAnalyticsPath(pathname);

  useLayoutEffect(() => {
    window["ga-disable-" + measurementId] = !enabled;
  }, [enabled]);

  if (!enabled) return null;

  return <>
    <Script id="asakai-ga-init" strategy="afterInteractive">{`
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
      window.gtag('js', new Date());
      window.gtag('config', '${measurementId}', {
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        page_location: location.origin + location.pathname
      });
    `}</Script>
    <Script id="asakai-ga-library" strategy="afterInteractive"
      src={"https://www.googletagmanager.com/gtag/js?id=" + measurementId} />
  </>;
}
