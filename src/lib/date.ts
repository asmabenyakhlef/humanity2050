import type { Locale } from "./i18n";

/** Year of an ISO partial date ("2019", "2019-04", "2019-04-10"). */
export const yearOf = (date: string): number => Number(date.slice(0, 4));

/** Fractional year for positioning on the timeline (2019-07 → ~2019.5). */
export function yearFraction(date: string): number {
  const [y = 0, m = 1, d = 1] = date.split("-").map(Number);
  return y + (m - 1) / 12 + (d - 1) / 365;
}

/** Formats an ISO partial date at its own precision, in the given locale. */
export function formatEventDate(date: string, lang: Locale): string {
  const [y, m, d] = date.split("-").map(Number);
  if (!y || !m) return String(y);
  const options: Intl.DateTimeFormatOptions = d
    ? { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }
    : { month: "long", year: "numeric", timeZone: "UTC" };
  return new Intl.DateTimeFormat(lang, options).format(Date.UTC(y, m - 1, d ?? 1));
}
