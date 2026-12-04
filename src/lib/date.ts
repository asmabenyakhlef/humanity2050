import type { Locale } from "./i18n";

export const yearOf = (date: string): number => Number(date.slice(0, 4));

export function yearFraction(date: string): number {
  const [y = 0, m = 1, d = 1] = date.split("-").map(Number);
  return y + (m - 1) / 12 + (d - 1) / 365;
}

export function formatEventDate(date: string, lang: Locale): string {
  const [y, m, d] = date.split("-").map(Number);
  if (!y || !m) return String(y);
  const options: Intl.DateTimeFormatOptions = d
    ? { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }
    : { month: "long", year: "numeric", timeZone: "UTC" };
  return new Intl.DateTimeFormat(lang, options).format(Date.UTC(y, m - 1, d ?? 1));
}
