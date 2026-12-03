import "server-only";
import { featuredSlugs, seedEvents, seedExhibitions, tourStops } from "@content/seed";
import { MuseumEvent } from "@/schemas/event";
import { Exhibition } from "@/schemas/exhibition";
import { Tour, type TourStop } from "@/schemas/tour";

export type ValidatedSeed = { events: MuseumEvent[]; exhibitions: Exhibition[]; featuredSlugs: string[]; tour: TourStop[] };

let memo: ValidatedSeed | undefined;

/**
 * content/seed validated with Zod, plus cross-reference checks (featured, exhibitions, basedOn).
 * Used by `npm run seed` before writing, and by the queries as the offline fallback. Throws on invalid content.
 */
export function getValidatedSeed(): ValidatedSeed {
  if (memo) return memo;
  const events = MuseumEvent.array()
    .parse(seedEvents)
    .sort((a, b) => a.date.localeCompare(b.date));
  const exhibitions = Exhibition.array().parse(seedExhibitions);
  const slugs = new Set(events.map((e) => e.slug));
  if (slugs.size !== events.length) throw new Error("Seed contains duplicate event slugs");
  if (new Set(exhibitions.map((x) => x.slug)).size !== exhibitions.length) throw new Error("Seed contains duplicate exhibition slugs");
  for (const slug of [...featuredSlugs, ...exhibitions.flatMap((x) => x.eventSlugs), ...events.flatMap((e) => e.basedOn ?? [])]) {
    if (!slugs.has(slug)) throw new Error(`Seed references unknown event "${slug}"`);
  }
  const tour = Tour.parse(tourStops);
  const dates = new Map(events.map((e) => [e.slug, e.date]));
  tour.forEach((stop, i) => {
    const room = exhibitions.find((x) => x.slug === stop.room);
    if (!room?.eventSlugs.includes(stop.event)) throw new Error(`Tour stop ${i + 1}: "${stop.event}" is not in room "${stop.room}"`);
    const previous = tour[i - 1];
    if (previous && (dates.get(previous.event) ?? "") > (dates.get(stop.event) ?? "")) throw new Error(`Tour stop ${i + 1} is out of chronological order`);
  });
  if (!dates.get(tour.at(-1)?.event ?? "")?.startsWith("2046")) throw new Error("The tour must end on 2046");
  memo = { events, exhibitions, featuredSlugs, tour };
  return memo;
}
