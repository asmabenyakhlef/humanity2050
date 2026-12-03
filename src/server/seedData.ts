import "server-only";
import { featuredSlugs, seedEvents, seedExhibitions } from "@content/seed";
import { MuseumEvent } from "@/schemas/event";
import { Exhibition } from "@/schemas/exhibition";

export type ValidatedSeed = { events: MuseumEvent[]; exhibitions: Exhibition[]; featuredSlugs: string[] };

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
  memo = { events, exhibitions, featuredSlugs };
  return memo;
}
