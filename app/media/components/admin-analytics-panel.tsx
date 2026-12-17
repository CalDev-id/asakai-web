"use client";

import { useEffect, useState } from "react";
import { BarChart3, ExternalLink, RefreshCw } from "lucide-react";
import type { AnalyticsReport } from "@media/lib/ga4-report";

const reportUrl = "https://datastudio.google.com/reporting/947e2e2f-e060-484d-b0bd-2d35348082b3/page/t4gFG";
const number = new Intl.NumberFormat("id-ID");
const shortDate = (date: string) => new Intl.DateTimeFormat("id-ID", {
  day: "numeric", month: "short", timeZone: "UTC",
}).format(new Date(date + "T12:00:00Z"));

function ViewsChart({ report }: { report: AnalyticsReport }) {
  const max = Math.max(4, Math.ceil(Math.max(...report.days.map(day => day.views)) / 4) * 4);
  const points = report.days.map((day, i) => ({
    x: i * 720 / Math.max(1, report.days.length - 1),
    y: 160 - day.views / max * 160,
    day,
  }));
  const line = points.map(p => `${p.x},${p.y}`).join(" ");
  const area = points.length ? `M 0,160 L ${points.map(p => `${p.x},${p.y}`).join(" L ")} L 720,160 Z` : "";
  return <div className="analytics-chart" aria-label="Grafik tayangan harian">
    <div className="analytics-axis">
      {[4, 3, 2, 1, 0].map(n => <span key={n}>{number.format(max * n / 4)}</span>)}
    </div>
    <div className="analytics-plot">
      <svg viewBox="0 0 720 160" preserveAspectRatio="none" role="img" aria-label="Tayangan per hari selama 30 hari">
        <defs><linearGradient id="analytics-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#2385d1" stopOpacity=".23" />
          <stop offset="100%" stopColor="#2385d1" stopOpacity=".02" />
        </linearGradient></defs>
        {[0, 40, 80, 120, 160].map(y => <line key={y} x1="0" x2="720" y1={y} y2={y} stroke="#e3eaf2" vectorEffect="non-scaling-stroke" />)}
        <path d={area} fill="url(#analytics-fill)" />
        <polyline points={line} fill="none" stroke="#1476c6" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        {points.map(p => <circle key={p.day.date} cx={p.x} cy={p.y} r="3.5" fill="#1476c6" opacity="0">
          <title>{shortDate(p.day.date)}: {number.format(p.day.views)} tayangan</title>
        </circle>)}
      </svg>
      <div className="analytics-dates">
        {[0, 7, 14, 21, 29].map(i => <span key={i}>{report.days[i] ? shortDate(report.days[i].date) : ""}</span>)}
      </div>
    </div>
  </div>;
}

export function AdminAnalyticsPanel() {
  const [state, setState] = useState<"loading" | "ready" | "setup_required" | "unavailable">("loading");
  const [report, setReport] = useState<AnalyticsReport | null>(null);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/media/admin/analytics-data/", { credentials: "same-origin", cache: "no-store", signal: controller.signal })
      .then(async response => {
        const data = await response.json() as { status?: string; report?: AnalyticsReport };
        if (controller.signal.aborted) return;
        if (response.ok && data.status === "ready" && data.report?.days?.length === 30) {
          setReport(data.report); setState("ready");
        } else setState(data.status === "setup_required" ? "setup_required" : "unavailable");
      })
      .catch(() => { if (!controller.signal.aborted) setState("unavailable"); });
    return () => controller.abort();
  }, [attempt]);

  return <section className="admin-analytics-panel" aria-labelledby="analytics-title">
    <div className="analytics-heading">
      <span className="analytics-icon"><BarChart3 size={21} /></span>
      <div><p className="admin-form-eyebrow">WEBSITE ANALYTICS</p><h2 id="analytics-title">Kunjungan website</h2></div>
      <a className="admin-text-link" href={reportUrl} target="_blank" rel="noopener noreferrer">
        Buka laporan <ExternalLink size={14} />
      </a>
    </div>
    <div className="analytics-metrics">
      <div><span>Tayangan halaman</span><strong>{report ? number.format(report.views) : "—"}</strong></div>
      <div><span>Sesi</span><strong>{report ? number.format(report.sessions) : "—"}</strong></div>
      <small>30 hari terakhir</small>
    </div>
    {state === "ready" && report ? <ViewsChart report={report} /> :
      <div className="analytics-empty" role="status">
        <BarChart3 size={22} />
        <span>{state === "loading" ? "Memuat analitik..." : state === "setup_required"
          ? "Hubungkan akses baca GA4 untuk menampilkan grafik." : "Data GA4 belum dapat dimuat."}</span>
        {state === "unavailable" && <button type="button" onClick={() => { setState("loading"); setAttempt(n => n + 1); }}>
          <RefreshCw size={14} /> Coba lagi
        </button>}
      </div>}
  </section>;
}
