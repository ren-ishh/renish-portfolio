export type Day = { date: string; count: number; level: number };

// The public profile includes a level for each day and an accessible count
// in its associated tooltip. Join by ID since GitHub groups days by weekday.
export function parseContributions(html: string): Day[] {
  const counts = new Map<string, number>();
  for (const [, id, value] of html.matchAll(
    /<tool-tip\b[^>]*\bfor="(contribution-day-[^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on /g,
  )) {
    counts.set(id, value === "No" ? 0 : Number(value.replaceAll(",", "")));
  }
  const days: Day[] = [];
  for (const [cell] of html.matchAll(/<td\b[^>]*data-date="[^"]+"[^>]*>/g)) {
    const date = cell.match(/data-date="(\d{4}-\d\d-\d\d)"/)?.[1];
    const count = counts.get(cell.match(/\bid="([^"]+)"/)?.[1] ?? "");
    const level = Number(cell.match(/data-level="([0-4])"/)?.[1]);
    if (!date || count === undefined || !Number.isInteger(level))
      throw new Error("Incomplete contribution calendar");
    days.push({ date, count, level });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  if (
    days.length < 365 ||
    days.some((day, i) => i > 0 && Date.parse(day.date) - Date.parse(days[i - 1].date) !== 86400000)
  ) {
    throw new Error("Missing dates in GitHub calendar");
  }
  return days;
}

export async function getContributions() {
  try {
    const response = await fetch("https://github.com/users/ren-ishh/contributions", {
      headers: { "Accept-Language": "en-US" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("GitHub calendar returned " + response.status);
    return parseContributions(await response.text());
  } catch (error) {
    console.warn("GitHub calendar unavailable", error);
    return [];
  }
}

// parseContributions returns a continuous sequence sorted by date.
export function activityStats(days: Day[]) {
  let total = 0,
    activeDays = 0,
    longest = 0,
    streak = 0;
  for (const { count } of days) {
    total += count;
    if (count > 0) {
      activeDays++;
      streak++;
      longest = Math.max(longest, streak);
    } else streak = 0;
  }
  return { total, activeDays, longest };
}
