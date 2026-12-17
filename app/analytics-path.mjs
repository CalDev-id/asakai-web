export function isPublicAnalyticsPath(pathname) {
  const path = (pathname || "/").replace(/\/+$/, "") || "/";
  return path === "/" || /^\/(en|id)(\/|$)/.test(path)
    || /^\/media\/(en|id)(\/|$)/.test(path);
}

