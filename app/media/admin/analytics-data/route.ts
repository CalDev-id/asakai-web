import { mediaServerFetch } from "@media/lib/server-api";
import { analyticsConfigured, getAnalyticsReport, getAnalyticsRealtime } from "@media/lib/ga4-report";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" };

export async function GET(request: Request) {
  try {
    const session = await mediaServerFetch("/api/v1/admin/me");
    if (!session.ok) return Response.json({ status: "unauthorized" }, { status: 401, headers });
    const { user } = await session.json() as { user?: { role?: string } };
    if (user?.role !== "SUPER_ADMIN") return Response.json({ status: "forbidden" }, { status: 403, headers });
    if (!analyticsConfigured()) return Response.json({ status: "setup_required" }, { headers });
    if (new URL(request.url).searchParams.get("realtime") === "1") {
      return Response.json({ status: "ready", realtime: await getAnalyticsRealtime() }, { headers });
    }
    return Response.json({ status: "ready", report: await getAnalyticsReport() }, { headers });
  } catch {
    return Response.json({ status: "unavailable" }, { status: 503, headers });
  }
}
