"use client";

import type { ReactNode } from "react";
import Link from "@media/components/media-link";
import { usePathname } from "next/navigation";
import { isAdminNavigationActive } from "@media/lib/admin-navigation";
import { prefetchAdminData } from "@media/lib/admin-data";

const adminDataByRoute: Record<string, string> = {
  "/admin": "dashboard",
  "/admin/articles": "articles",
  "/admin/categories": "categories",
  "/admin/settings": "me",
  "/admin/users": "users",
};

export function AdminNavLink({
  href,
  label,
  prefetch = true,
  children,
}: {
  href: string;
  label?: string;
  prefetch?: boolean;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const active = isAdminNavigationActive(pathname, href);
  const dataPath = adminDataByRoute[href];
  const warmData = () => {
    if (dataPath) void prefetchAdminData(dataPath).catch(() => undefined);
  };

  return (
    <Link
      className={"admin-nav-item" + (active ? " admin-nav-item-active" : "")}
      href={href}
      aria-label={label}
      title={label}
      prefetch={prefetch}
      aria-current={active ? "page" : undefined}
      onMouseEnter={warmData}
      onFocus={warmData}
      onTouchStart={warmData}
    >
      {children}
    </Link>
  );
}
