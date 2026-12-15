import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { mediaServerFetch } from "@media/lib/server-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const requestOrigin = request.headers.get("origin");
  if (!requestOrigin || requestOrigin !== new URL(request.url).origin) {
    return NextResponse.json({ error: "Origin tidak diizinkan." }, { status: 403 });
  }

  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin") {
    return NextResponse.json({ error: "Permintaan lintas situs ditolak." }, { status: 403 });
  }

  const authResponse = await mediaServerFetch("/api/v1/admin/me");
  if (!authResponse.ok) {
    return NextResponse.json(
      { error: "Sesi admin tidak valid." },
      { status: authResponse.status === 403 ? 403 : 401 },
    );
  }

  revalidateTag("asakai-media-public-content", { expire: 0 });
  revalidateTag("asakai-media-public-sitemap", { expire: 0 });
  revalidatePath("/media/[locale]", "page");
  revalidatePath("/media/[locale]/[category]", "page");
  revalidatePath("/media/[locale]/article/[slug]", "page");
  revalidatePath("/sitemap.xml");
  revalidatePath("/news-sitemap.xml");

  return NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
