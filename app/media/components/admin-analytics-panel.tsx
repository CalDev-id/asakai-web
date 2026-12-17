"use client";

import "./admin-analytics.css";

import { useEffect, useState } from "react";
import { BarChart3, ExternalLink, RefreshCw, FileText, Radio } from "lucide-react";
import type { AnalyticsReport, Breakdown } from "@media/lib/ga4-report";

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

function BreakdownList({ title, items }: { title: string; items: Breakdown[] }) {
  const total = items.reduce((sum, item) => sum + item.sessions, 0);
  return <div className="analytics-detail-card">
    <h3>{title}</h3>
    {items.length ? items.map(item => <div className="analytics-breakdown" key={item.label}>
      <div><span>{item.label}</span><strong>{number.format(item.sessions)}</strong></div>
      <div className="analytics-bar"><i style={{ width: (total ? item.sessions / total * 100 : 0) + "%" }} /></div>
    </div>) : <p>Belum ada data.</p>}
  </div>;
}

function AnalyticsDetails({ report }: { report: AnalyticsReport }) {
  return <div className="analytics-details">
    <div className="analytics-detail-card analytics-pages">
      <h3><FileText size={17} /> Halaman terpopuler</h3>
      {report.pages.length ? <ol>{report.pages.map((page, index) => <li key={page.path + page.title}>
        <span className="analytics-rank">{index + 1}</span>
        <span className="analytics-page-name"><strong>{page.title}</strong><small>{page.path}</small></span>
        <b>{number.format(page.views)} <small>tayangan</small></b>
      </li>)}</ol> : <p>Belum ada tayangan halaman.</p>}
      <small>Tayangan · 30 hari terakhir</small>
    </div>

  </div>;
}

function RealtimeVisitors() {
  const [active, setActive] = useState<number | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "unavailable">("loading");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/media/admin/analytics-data/?realtime=1", { credentials: "same-origin", cache: "no-store", signal: controller.signal })
      .then(async response => {
        const data = await response.json() as { status?: string; realtime?: { activeUsers: number } };
        if (controller.signal.aborted) return;
        if (response.ok && data.status === "ready" && data.realtime) {
          setActive(data.realtime.activeUsers); setStatus("ready");
        } else setStatus("unavailable");
      }).catch(() => { if (!controller.signal.aborted) setStatus("unavailable"); });
    return () => controller.abort();
  }, [attempt]);
  return <div className="analytics-live">
    <span className="analytics-live-icon"><Radio size={20} /></span>
    <div><strong>{status === "ready" && active !== null ? number.format(active) : "—"}</strong>
      <span>Pengguna aktif · 30 menit terakhir</span></div>
    <button type="button" aria-label="Perbarui data realtime" title="Perbarui data realtime"
      disabled={status === "loading"} onClick={() => { setStatus("loading"); setAttempt(n => n + 1); }}>
      <RefreshCw size={15} />
    </button>
    {status === "unavailable" && <small>Data realtime belum tersedia.</small>}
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
    <RealtimeVisitors />
    <div className="analytics-metrics">
      <div><span>Tayangan halaman</span><strong>{report ? number.format(report.views) : "—"}</strong></div>
      <div><span>Sesi</span><strong>{report ? number.format(report.sessions) : "—"}</strong></div>
      <div><span>Pengguna aktif</span><strong>{report ? number.format(report.users) : "—"}</strong></div>
      <small>30 hari terakhir</small>
    </div>
    {state === "ready" && report ? <><div className="analytics-overview-grid"><div className="analytics-chart-card"><div className="analytics-chart-heading"><div><h3>Tren tayangan</h3><p>Performa halaman selama 30 hari</p></div><span>Harian</span></div><ViewsChart report={report} /><p className="analytics-note">Data GA4 dapat tertunda 24–48 jam.</p></div><div className="analytics-side"><BreakdownList title="Sumber kunjungan" items={report.channels} /><BreakdownList title="Perangkat" items={report.devices} /></div></div><AnalyticsDetails report={report} /></> :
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
