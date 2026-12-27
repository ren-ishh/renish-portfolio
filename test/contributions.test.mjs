import test from "node:test";
import assert from "node:assert/strict";
import { parseContributions, activityStats } from "../src/lib/contributions.ts";

const sample = Array.from({ length: 365 }, (_, index) => {
  const date = new Date(Date.UTC(2025, 0, index + 1)).toISOString().slice(0, 10);
  const id = "contribution-day-component-" + index;
  return `<td data-date="${date}" id="${id}" data-level="${index % 5}"></td><tool-tip for="${id}">${["No contributions", "1 contribution", "2 contributions", "3 contributions", "1,000 contributions"][index % 5]} on ${date}</tool-tip>`;
});
test("orders GitHub activity by date and handles singular, zero and formatted counts", () => {
  const days = parseContributions([...sample].reverse().join(""));
  assert.equal(days.length, 365);
  assert.equal(days[0].date, "2025-01-01");
  assert.deepEqual(
    days.slice(0, 5).map((d) => d.count),
    [0, 1, 2, 3, 1000],
  );
});
test("rejects partial calendars and missing counts instead of reporting false inactivity", () => {
  assert.throws(() => parseContributions(sample.slice(1).join("")));
  assert.throws(() => parseContributions(sample.join("").replace(/<tool-tip[^>]*>/, "")));
});

test("activity distinguishes contribution counts, active days and consecutive days", () => {
  const counts = [2, 7, 0, 1, 0, 3, 1, 2];
  const days = counts.map((count) => ({ count }));
  assert.deepEqual(activityStats(days), { total: 16, activeDays: 6, longest: 3 });
  assert.deepEqual(activityStats(days.slice(0, 4)), { total: 10, activeDays: 3, longest: 2 });
  assert.deepEqual(activityStats([]), { total: 0, activeDays: 0, longest: 0 });
});
