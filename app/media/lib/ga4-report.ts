import "server-only";
import { createSign } from "node:crypto";
import { unstable_cache } from "next/cache";
import { aggregateArticleViews } from "@media/lib/article-list";

type ServiceAccount = { client_email: string; private_key: string };
type ReportRow = { dimensionValues?: { value: string }[]; metricValues?: { value: string }[] };
type Report = { rows?: ReportRow[] };
export type AnalyticsDay = { date: string; views: number; sessions: number };
export type PageMetric = { path: string; title: string; views: number };
export type Breakdown = { label: string; sessions: number };
export type AnalyticsReport = {
  days: AnalyticsDay[]; views: number; sessions: number; users: number;
  pages: PageMetric[]; channels: Breakdown[]; devices: Breakdown[]; updatedAt: string;
};

export function analyticsConfigured() {
  return Boolean(process.env.GA4_SERVICE_ACCOUNT_BASE64);
}

async function accessToken() {
  const credentials = JSON.parse(Buffer.from(process.env.GA4_SERVICE_ACCOUNT_BASE64 || "", "base64").toString("utf8")) as ServiceAccount;
  if (!credentials.client_email || !credentials.private_key) throw new Error("Invalid analytics configuration");
  const now = Math.floor(Date.now() / 1000);
  const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString("base64url");
  const payload = encode({ alg: "RS256", typ: "JWT" }) + "." + encode({
    iss: credentials.client_email, scope: "https://www.googleapis.com/auth/analytics.readonly",
    aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600,
  });
  const signature = createSign("RSA-SHA256").update(payload).sign(credentials.private_key, "base64url");
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST", cache: "no-store", signal: AbortSignal.timeout(10000),
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: payload + "." + signature }),
  });
  if (!response.ok) throw new Error("Analytics authentication failed");
  const result = await response.json() as { access_token?: string };
  if (!result.access_token) throw new Error("Analytics authentication failed");
  return result.access_token;
}

async function analyticsRequest(endpoint: string, body: object) {
  const token = await accessToken();
  const response = await fetch("https://analyticsdata.googleapis.com/v1beta/properties/570731573:" + endpoint, {
    method: "POST", cache: "no-store", signal: AbortSignal.timeout(10000),
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error("Analytics report unavailable");
  return response.json();
}

function jakartaDate(offset: number) {
  const date = new Date(Date.now() + 7 * 3600000);
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}

const metric = (row: ReportRow | undefined, index = 0) => Number(row?.metricValues?.[index]?.value) || 0;
const dimension = (row: ReportRow, index = 0) => row.dimensionValues?.[index]?.value || "(not set)";

async function fetchReport(): Promise<AnalyticsReport> {
  const dateRanges = [{ startDate: jakartaDate(-29), endDate: jakartaDate(0) }];
  const report = (dimensions: string[], metrics: string[], limit: number, sort?: string) => ({
    dateRanges, dimensions: dimensions.map(name => ({ name })), metrics: metrics.map(name => ({ name })),
    limit: String(limit), ...(sort ? { orderBys: [{ metric: { metricName: sort }, desc: true }] } : {}),
  });
  const result = await analyticsRequest("batchRunReports", { requests: [
    report(["date"], ["screenPageViews", "sessions"], 100),
    report([], ["activeUsers", "screenPageViews", "sessions"], 1),
    report(["pagePath", "pageTitle"], ["screenPageViews"], 10, "screenPageViews"),
    report(["sessionDefaultChannelGroup"], ["sessions"], 10, "sessions"),
    report(["deviceCategory"], ["sessions"], 10, "sessions"),
  ] }) as { reports?: Report[] };
  const [daily, total, pages, channels, devices] = result.reports || [];
  if (!daily || !total || !pages || !channels || !devices) throw new Error("Incomplete analytics report");
  const rows = new Map((daily.rows || []).map(row => [dimension(row), { views: metric(row), sessions: metric(row, 1) }]));
  const days = Array.from({ length: 30 }, (_, i) => {
    const date = jakartaDate(i - 29);
    return { date, ...(rows.get(date.replace(/-/g, "")) || { views: 0, sessions: 0 }) };
  });
  const summary = total.rows?.[0];
  const breakdown = (r: Report) => (r.rows || []).map(row => ({ label: dimension(row), sessions: metric(row) }));
  return {
    days, users: metric(summary), views: metric(summary, 1), sessions: metric(summary, 2),
    pages: (pages.rows || []).map(row => ({ path: dimension(row), title: dimension(row, 1), views: metric(row) })),
    channels: breakdown(channels), devices: breakdown(devices), updatedAt: new Date().toISOString(),
  };
}

async function fetchRealtime() {
  const result = await analyticsRequest("runRealtimeReport", { metrics: [{ name: "activeUsers" }] }) as Report;
  return { activeUsers: metric(result.rows?.[0]), updatedAt: new Date().toISOString() };
}

// Cache aggregates only. Credentials and access tokens stay on the server.
export const getAnalyticsReport = unstable_cache(fetchReport, ["asakai-ga4-overview-v2"], { revalidate: 900 });
export const getAnalyticsRealtime = unstable_cache(fetchRealtime, ["asakai-ga4-realtime-v1"], { revalidate: 60 });


// Article metrics aggregate both public locale URLs and ignore non-article pages.
async function fetchArticleViews() {
  const rows: { path: string; views: number }[] = [];
  const limit = 10000;
  for (let offset = 0; ; offset += limit) {
    const result = await analyticsRequest("runReport", {
      dateRanges: [{ startDate: jakartaDate(-29), endDate: jakartaDate(0) }],
      dimensions: [{ name: "pagePath" }],
      metrics: [{ name: "screenPageViews" }],
      dimensionFilter: { filter: { fieldName: "pagePath", stringFilter: {
        matchType: "FULL_REGEXP", value: "^/media/(id|en)/article/[^/]+/?$", caseSensitive: true,
      } } },
      orderBys: [{ dimension: { dimensionName: "pagePath" } }],
      limit: String(limit), offset: String(offset),
    }) as Report & { rowCount?: number };
    for (const row of result.rows ?? []) rows.push({ path: dimension(row), views: metric(row) });
    if ((result.rows?.length ?? 0) < limit || offset + limit >= (result.rowCount ?? Infinity)) break;
  }
  return aggregateArticleViews(rows);
}
export const getArticleViews = unstable_cache(fetchArticleViews, ["asakai-ga4-article-views-v1"], { revalidate: 900 });
