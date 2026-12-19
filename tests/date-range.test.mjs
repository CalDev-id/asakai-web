import test from "node:test";
import assert from "node:assert/strict";
import { selectDateRange, calendarDays } from "../app/media/lib/date-range.ts";

test("range starts, completes, handles reverse selection, same day and restarts", () => {
  assert.deepEqual(selectDateRange("", "", "2026-12-19"), ["2026-12-19", ""]);
  assert.deepEqual(selectDateRange("2026-12-19", "", "2026-12-15"), ["2026-12-15", "2026-12-19"]);
  assert.deepEqual(selectDateRange("2026-12-19", "", "2026-12-19"), ["2026-12-19", "2026-12-19"]);
  assert.deepEqual(selectDateRange("2026-12-15", "2026-12-19", "2027-01-01"), ["2027-01-01", ""]);
});
test("calendar has Monday alignment and leap-year dates", () => {
  const days = calendarDays(2024, 1);
  assert.equal(days[3], "2024-02-01");
  assert.equal(days.filter(Boolean).length, 29);
  assert.equal(days[31], "2024-02-29");
  assert.equal(days.length % 7, 0);
});
