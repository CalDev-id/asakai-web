import "server-only";
import { createSign } from "node:crypto";
import { unstable_cache } from "next/cache";

type ServiceAccount = { client_email: string; private_key: string };
type ReportRow = { dimensionValues?: { value: string }[]; metricValues?: { value: string }[] };
export type AnalyticsDay = { date: string; views: number; sessions: number };
export type AnalyticsReport = { days: AnalyticsDay[]; views: number; sessions: number; updatedAt: string };

export function analyticsConfigured() {
  return Boolean(process.env.GA4_SERVICE_ACCOUNT_BASE64);
}

function account(): ServiceAccount {
  const value = JSON.parse(Buffer.from(process.env.GA4_SERVICE_ACCOUNT_BASE64 || "", "base64").toString("utf8"));
  if (!value.client_email || !value.private_key) throw new Error("Invalid analytics configuration");
  return value;
}

async function accessToken() {
  const credentials = account();
  const now = Math.floor(Date.now() / 1000);
  const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString("base64url");
  const payload = encode({ alg: "RS256", typ: "JWT" }) + "." + encode({
    iss: credentials.client_email,
    scope: "https://www.googleapis.com/auth/analytics.readonly",
    aud: "https://oauth2.googleapis.com/token",
    iat: now, exp: now + 3600,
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

function jakartaDate(offset: number) {
  const date = new Date(Date.now() + 7 * 3600000);
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}

async function fetchReport(): Promise<AnalyticsReport> {
  const token = await accessToken();
  const startDate = jakartaDate(-29);
  const endDate = jakartaDate(0);
  const response = await fetch("https://analyticsdata.googleapis.com/v1beta/properties/570731573:runReport", {
    method: "POST", cache: "no-store", signal: AbortSignal.timeout(10000),
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify({
      dateRanges: [{ startDate, endDate }],
      dimensions: [{ name: "date" }],
      metrics: [{ name: "screenPageViews" }, { name: "sessions" }],
      orderBys: [{ dimension: { dimensionName: "date" } }],
      limit: "100",
    }),
  });
  if (!response.ok) throw new Error("Analytics report unavailable");
  const result = await response.json() as { rows?: ReportRow[] };
  const rows = new Map((result.rows || []).map(row => [
    row.dimensionValues?.[0]?.value,
    { views: Number(row.metricValues?.[0]?.value) || 0, sessions: Number(row.metricValues?.[1]?.value) || 0 },
  ]));
  const days = Array.from({ length: 30 }, (_, i) => {
    const date = jakartaDate(i - 29);
    return { date, ...(rows.get(date.replace(/-/g, "")) || { views: 0, sessions: 0 }) };
  });
  return { days, views: days.reduce((n, d) => n + d.views, 0), sessions: days.reduce((n, d) => n + d.sessions, 0), updatedAt: new Date().toISOString() };
}

// Cache aggregate data only. Credentials and access tokens never leave the server.
export const getAnalyticsReport = unstable_cache(fetchReport, ["asakai-ga4-daily-v1"], { revalidate: 900 });
