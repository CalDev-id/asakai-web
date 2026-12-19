export function selectDateRange(from: string, to: string, date: string): [string, string] {
  if (!from || to) return [date, ""];
  return date < from ? [date, from] : [from, date];
}

export function calendarDays(year: number, month: number): (string | null)[] {
  const offset = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7;
  const count = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return Array.from({ length: Math.ceil((offset + count) / 7) * 7 }, (_, index) => {
    const day = index - offset + 1;
    return day < 1 || day > count ? null : new Date(Date.UTC(year, month, day)).toISOString().slice(0, 10);
  });
}
