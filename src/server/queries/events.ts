import "server-only";
import { featuredSlugs, seedEvents, seedExhibitions } from "@content/seed";
import { yearFraction } from "@/lib/date";
import type { Locale } from "@/lib/i18n";
import { MuseumEvent, type EventKind } from "@/schemas/event";
import { Exhibition } from "@/schemas/exhibition";

// Phase 2: validated static seed. A later phase swaps these bodies for MongoDB queries; signatures stay.
const events = MuseumEvent.array()
  .parse(seedEvents)
  .sort((a, b) => a.date.localeCompare(b.date));
const exhibitions = Exhibition.array().parse(seedExhibitions);
const bySlug = new Map(events.map((event) => [event.slug, event]));

for (const slug of [...featuredSlugs, ...exhibitions.flatMap((x) => x.eventSlugs)]) {
  if (!bySlug.has(slug)) throw new Error(`Seed references unknown event "${slug}"`);
}

const normalize = (text: string) =>
  text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export async function getEvents(): Promise<MuseumEvent[]> {
  return events;
}

export async function getFeaturedEvents(): Promise<MuseumEvent[]> {
  return featuredSlugs.flatMap((slug) => bySlug.get(slug) ?? []);
}

export type ExhibitionWithKinds = Exhibition & { kinds: EventKind[] };

export async function getExhibitions(): Promise<ExhibitionWithKinds[]> {
  return exhibitions.map((x) => ({
    ...x,
    kinds: x.eventSlugs.flatMap((slug) => bySlug.get(slug)?.kind ?? []),
  }));
}

export async function getArchiveStats() {
  const historical = events.filter((e) => e.kind === "historical").length;
  return { total: events.length, historical, speculative: events.length - historical };
}

/** Minimal, serializable data for the 3D stage. */
export type TimelineMarker = { slug: string; year: number; kind: EventKind };

export async function getTimelineMarkers(): Promise<TimelineMarker[]> {
  return events.map((e) => ({ slug: e.slug, year: yearFraction(e.date), kind: e.kind }));
}

/** Accent-insensitive search over the current locale's text and the date. */
export async function searchEvents(query: string, lang: Locale): Promise<MuseumEvent[]> {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return events;
  return events.filter((e) => {
    const haystack = normalize([e.date, e.title[lang], e.summary[lang], e.body[lang]].join(" "));
    return terms.every((term) => haystack.includes(term));
  });
}
