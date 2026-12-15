function normalizePath(path: string) {
  const normalized = path.replace(/\/+$/, "");
  return normalized || "/";
}

export function isAdminNavigationActive(pathname: string, href: string) {
  if (!href.startsWith("/admin")) return false;

  const current = normalizePath(pathname);
  const target = normalizePath("/media" + href);

  // The overview item is active only on the overview route, not on its children.
  if (target === "/media/admin") return current === target;

  return current === target || current.startsWith(target + "/");
}
