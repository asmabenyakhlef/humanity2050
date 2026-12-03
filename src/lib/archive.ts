import type { Locale } from "./i18n";

export type ArchiveParams = { q?: string; era?: string; domain?: string };

/** Builds an /archive URL, dropping empty params so links stay clean and shareable. */
export function archiveHref(lang: Locale, params: ArchiveParams): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) if (value) search.set(key, value);
  const qs = search.toString();
  return `/${lang}/archive${qs ? `?${qs}` : ""}`;
}
