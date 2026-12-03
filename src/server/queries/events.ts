import "server-only";
import { featuredSlugs } from "@content/seed";
import { yearFraction, yearOf } from "@/lib/date";
import type { Locale } from "@/lib/i18n";
import type { Domain, EventKind, MuseumEvent } from "@/schemas/event";
import type { Exhibition } from "@/schemas/exhibition";
import { loadEvents, loadExhibitions } from "./source";

// Data comes from MongoDB through cached loaders (see ./source), falling back to the validated seed.
// The collection is small (tens of records): derived views are computed in memory from the cached list.

const indexBySlug = (events: MuseumEvent[]) => new Map(events.map((event) => [event.slug, event]));
const permanentFirst = (a: Exhibition, b: Exhibition) => Number(a.type === "temporary") - Number(b.type === "temporary");
const normalize = (text: string) =>
  text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export async function getEvents(): Promise<MuseumEvent[]> {
  return loadEvents();
}

export async function getEvent(slug: string) {
  const events = await loadEvents();
  const index = events.findIndex((e) => e.slug === slug);
  if (index === -1) return null;
  return { event: events[index]!, previous: events[index - 1] ?? null, next: events[index + 1] ?? null };
}

/** Curation stays in content/seed (an editorial choice, not data). */
export async function getFeaturedEvents(): Promise<MuseumEvent[]> {
  const bySlug = indexBySlug(await loadEvents());
  return featuredSlugs.flatMap((slug) => bySlug.get(slug) ?? []);
}

export type ExhibitionWithKinds = Exhibition & { kinds: EventKind[] };

/** Permanent collection first, then temporary exhibitions. */
export async function getExhibitions(): Promise<ExhibitionWithKinds[]> {
  const [events, exhibitions] = await Promise.all([loadEvents(), loadExhibitions()]);
  const bySlug = indexBySlug(events);
  return exhibitions
    .map((x) => ({ ...x, kinds: x.eventSlugs.flatMap((slug) => bySlug.get(slug)?.kind ?? []) }))
    .sort(permanentFirst);
}

export async function getEventExhibitions(slug: string): Promise<Exhibition[]> {
  return (await loadExhibitions()).filter((x) => x.eventSlugs.includes(slug)).sort(permanentFirst);
}

/** Speculative → the real events it extrapolates (basedOn); historical → the speculative events it inspired. */
export async function getRelatedEvents(event: MuseumEvent): Promise<{ basedOn: MuseumEvent[]; inspired: MuseumEvent[] }> {
  const events = await loadEvents();
  const bySlug = indexBySlug(events);
  return {
    basedOn: (event.basedOn ?? []).flatMap((slug) => bySlug.get(slug) ?? []),
    inspired: events.filter((e) => e.basedOn?.includes(event.slug)),
  };
}

export async function getArchiveStats() {
  const events = await loadEvents();
  const historical = events.filter((e) => e.kind === "historical").length;
  const domains = new Map<Domain, number>();
  for (const e of events) for (const d of e.domains) domains.set(d, (domains.get(d) ?? 0) + 1);
  return { total: events.length, historical, speculative: events.length - historical, domains };
}

/** Minimal, serializable, localized data for the 3D stage and its HTML companion links. */
export type TimelineNode = { slug: string; year: number; label: string; kind: EventKind; title: string };

export async function getTimelineNodes(lang: Locale): Promise<TimelineNode[]> {
  return (await loadEvents()).map((e) => ({
    slug: e.slug,
    year: yearFraction(e.date),
    label: String(yearOf(e.date)),
    kind: e.kind,
    title: e.title[lang],
  }));
}

export type ArchiveFilter = { query: string; kind?: EventKind; domain?: Domain };

/** Accent-insensitive search over the current locale's text and the date, plus era/category filters. */
export async function searchEvents({ query, kind, domain }: ArchiveFilter, lang: Locale): Promise<MuseumEvent[]> {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return (await loadEvents()).filter((e) => {
    if (kind && e.kind !== kind) return false;
    if (domain && !e.domains.includes(domain)) return false;
    if (terms.length === 0) return true;
    const haystack = normalize([e.date, e.title[lang], e.summary[lang], e.body[lang]].join(" "));
    return terms.every((term) => haystack.includes(term));
  });
}
