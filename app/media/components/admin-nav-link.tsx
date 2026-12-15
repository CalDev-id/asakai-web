"use client";

import type { ReactNode } from "react";
import Link from "@media/components/media-link";
import { usePathname } from "next/navigation";
import { isAdminNavigationActive } from "@media/lib/admin-navigation";

export function AdminNavLink({
  href,
  prefetch = true,
  children,
}: {
  href: string;
  prefetch?: boolean;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const active = isAdminNavigationActive(pathname, href);

  return (
    <Link
      className={"admin-nav-item" + (active ? " admin-nav-item-active" : "")}
      href={href}
      prefetch={prefetch}
      aria-current={active ? "page" : undefined}
    >
      {children}
    </Link>
  );
}
