"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { calendarDays, selectDateRange } from "@media/lib/date-range";
import { formatPublicationDate } from "@media/lib/publication-date";

const monthLabel = new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "UTC" });
const todayWib = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

export function AdminDateRange({ from, to, onChange }: { from: string; to: string; onChange: (from: string, to: string) => void }) {
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(() => new Date((from || todayWib()).slice(0, 7) + "-01T00:00:00Z"));
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const today = todayWib();
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); } };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [open]);
  function move(delta: number) {
    setMonth(current => new Date(Date.UTC(current.getUTCFullYear(), current.getUTCMonth() + delta, 1)));
  }
  function pick(date: string) {
    const [start, end] = selectDateRange(from, to, date);
    onChange(start, end);
    if (end) { setOpen(false); trigger.current?.focus(); }
  }
  const label = from ? formatPublicationDate(from, "id") + (to ? " – " + formatPublicationDate(to, "id") : " – …") : "Pilih tanggal";
  return (
    <div className="admin-date-range" ref={root}>
      <span id={id + "-label"}>Tanggal publish (WIB)</span>
      <button ref={trigger} type="button" className="admin-input admin-date-trigger" title={label} aria-labelledby={id + "-label " + id + "-value"} aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => {
        if (!open) setMonth(new Date((from || today).slice(0, 7) + "-01T00:00:00Z"));
        setOpen(value => !value);
      }}><CalendarDays size={16} aria-hidden="true" /><span id={id + "-value"}>{label}</span><ChevronDown size={15} aria-hidden="true" /></button>
      {open && <div className="admin-date-popover" id={id} role="group" aria-label="Kalender rentang tanggal">
        <div className="admin-date-month">
          <button type="button" aria-label="Bulan sebelumnya" title="Bulan sebelumnya" onClick={() => move(-1)}><ChevronLeft size={18} /></button>
          <strong>{monthLabel.format(month)}</strong>
          <button type="button" aria-label="Bulan berikutnya" title="Bulan berikutnya" onClick={() => move(1)}><ChevronRight size={18} /></button>
        </div>
        <div className="admin-date-grid">
          {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map(day => <span key={day} className="admin-date-weekday">{day}</span>)}
          {calendarDays(month.getUTCFullYear(), month.getUTCMonth()).map((date, index) => {
            if (!date) return <span key={"empty-" + index} />;
            const edge = date === from || date === to;
            const inside = Boolean(from && to && date > from && date < to);
            return <button key={date} type="button" className={["admin-date-day", edge ? "is-edge" : "", inside ? "is-inside" : "", date === today ? "is-today" : ""].join(" ")} aria-label={formatPublicationDate(date, "id")} aria-pressed={edge || inside} onClick={() => pick(date)}>{Number(date.slice(-2))}</button>;
          })}
        </div>
        <div className="admin-date-footer">
          <span aria-live="polite">{from && !to ? "Pilih tanggal akhir" : "Pilih tanggal awal"}</span>
          <button type="button" title="Reset tanggal" aria-label="Reset tanggal" onClick={() => onChange("", "")}><RotateCcw size={16} /></button>
        </div>
      </div>}
    </div>
  );
}
