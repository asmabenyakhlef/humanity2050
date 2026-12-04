import "server-only";
import { seedEvents } from "@content/seed";
import { MuseumEvent } from "@/schemas/event";

let memo: MuseumEvent[] | undefined;

/**
 * content/seed validated with Zod, plus cross-reference checks (basedOn).
 * Used by `npm run seed` before writing, and by the queries as the offline fallback. Throws on invalid content.
 */
export function getValidatedSeed(): MuseumEvent[] {
  if (memo) return memo;
  const events = MuseumEvent.array()
    .parse(seedEvents)
    .sort((a, b) => a.date.localeCompare(b.date));
  const slugs = new Set(events.map((e) => e.slug));
  if (slugs.size !== events.length) throw new Error("Seed contains duplicate event slugs");
  for (const slug of events.flatMap((e) => e.basedOn ?? [])) {
    if (!slugs.has(slug)) throw new Error(`Seed references unknown event "${slug}"`);
  }
  memo = events;
  return memo;
}
