import "server-only";
import { artifactFor } from "@/config/artifacts";
import type { MuseumExhibit } from "@/lib/corridor";
import { yearFraction, yearOf } from "@/lib/date";
import type { Locale } from "@/lib/i18n";
import { loadEvents } from "./source";

export async function getMuseumExhibits(lang: Locale): Promise<MuseumExhibit[]> {
  return (await loadEvents()).map((e) => ({
    slug: e.slug,
    kind: e.kind,
    year: yearFraction(e.date),
    label: String(yearOf(e.date)),
    title: e.title[lang],
    artifact: artifactFor(e.slug),
  }));
}
