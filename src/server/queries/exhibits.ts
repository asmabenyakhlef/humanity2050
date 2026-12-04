import "server-only";
import { artifactFor } from "@/config/artifacts";
import type { MuseumExhibit } from "@/lib/corridor";
import { formatEventDate, yearFraction, yearOf } from "@/lib/date";
import type { Locale } from "@/lib/i18n";
import { asLived } from "@/lib/story";
import { loadEvents } from "./source";

/** Exhibits for the immersive museum, where future records are told as lived (see asLived). */
export async function getMuseumExhibits(lang: Locale): Promise<MuseumExhibit[]> {
  return (await loadEvents()).map((e) => {
    const told = e.kind === "speculative" ? asLived : (text: string) => text;
    return {
    slug: e.slug,
    kind: e.kind,
    year: yearFraction(e.date),
    label: String(yearOf(e.date)),
    title: e.title[lang],
    artifact: artifactFor(e.slug),
    date: e.date,
    dateLabel: formatEventDate(e.date, lang),
    summary: told(e.summary[lang]),
    body: told(e.body[lang]),
    domains: e.domains,
    sources: e.sources.map(({ title, publisher, url }) => ({ title, publisher, url })),
    };
  });
}
