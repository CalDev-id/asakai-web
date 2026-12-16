import type { ReactNode } from "react";
import type { Locale } from "@media/lib/site";
import { SiteFooter } from "@media/components/site-footer";

export function PublicShell({
  children,
  locale,
}: {
  children: ReactNode;
  locale: Locale;
}) {
  return (
    <div className="site-shell media-public" lang={locale}>
      <main className="site-main">{children}</main>
      <SiteFooter locale={locale} />
    </div>
  );
}
