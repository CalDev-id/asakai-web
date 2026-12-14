import type { ReactNode } from "react";
import type { Locale } from "@media/lib/site";
import { SiteFooter } from "@media/components/site-footer";
import { SiteHeader } from "@media/components/site-header";

export function PublicShell({
  children,
  locale,
}: {
  children: ReactNode;
  locale: Locale;
}) {
  return (
    <div className="site-shell" lang={locale}>
      <SiteHeader locale={locale} />
      <main className="site-main">{children}</main>
      <SiteFooter locale={locale} />
    </div>
  );
}
