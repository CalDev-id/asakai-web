export const dynamic = "force-static";
const BASE="https://asakai.id";
export default function robots(){return {rules:{userAgent:"*",allow:"/"},sitemap:`${BASE}/sitemap.xml`,host:BASE}}
