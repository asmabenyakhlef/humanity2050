import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { z } from "zod";
import { MuseumEvent } from "@/schemas/event";
import { Exhibition } from "@/schemas/exhibition";
import { CACHE_TAGS } from "@/server/cacheTags";
import { connectToDatabase } from "@/server/db";
import { EventModel } from "@/server/models/Event";
import { ExhibitionModel } from "@/server/models/Exhibition";
import { getValidatedSeed } from "@/server/seedData";

/** After a failure, skip the database for a while instead of waiting on a timeout for every query. */
const RETRY_AFTER_MS = 30_000;
let retryAt = 0;

type Loaded<T> = { data: T[]; fallback: boolean };

/** Reads a collection and validates it with Zod; on any failure (or an empty collection) serves the validated seed. */
async function fromDatabase<S extends z.ZodType>(
  label: string,
  schema: S,
  read: () => Promise<unknown[]>,
  fallback: () => z.infer<S>[],
): Promise<Loaded<z.infer<S>>> {
  if (Date.now() >= retryAt) {
    try {
      await connectToDatabase();
      const docs = await read();
      if (docs.length === 0) throw new Error("collection is empty, run `npm run seed`");
      return { data: schema.array().parse(docs), fallback: false };
    } catch (error) {
      retryAt = Date.now() + RETRY_AFTER_MS;
      // Messages from db.ts and our own errors are safe; anything else is reduced to its name (never a URI).
      const reason = error instanceof Error ? (error.name === "Error" ? error.message : error.name) : "unknown error";
      console.warn(`[humanity2050] ${label}: database unavailable (${reason}); serving validated seed.`);
    }
  }
  return { data: fallback(), fallback: true };
}

export async function loadEvents(): Promise<MuseumEvent[]> {
  "use cache";
  cacheTag(CACHE_TAGS.events);
  const { data, fallback } = await fromDatabase(
    "events",
    MuseumEvent,
    () => EventModel.find().sort({ date: 1, slug: 1 }).lean(),
    () => getValidatedSeed().events,
  );
  // Seeded data changes only through `npm run seed` (which revalidates the tag); a fallback retries soon.
  if (fallback) cacheLife("minutes");
  else cacheLife("days");
  return data;
}

export async function loadExhibitions(): Promise<Exhibition[]> {
  "use cache";
  cacheTag(CACHE_TAGS.exhibitions);
  const { data, fallback } = await fromDatabase(
    "exhibitions",
    Exhibition,
    () => ExhibitionModel.find().sort({ slug: 1 }).lean(),
    () => getValidatedSeed().exhibitions,
  );
  if (fallback) cacheLife("minutes");
  else cacheLife("days");
  // Room order is editorial (content/seed order); rooms not in the seed go last, by slug.
  const position = new Map(getValidatedSeed().exhibitions.map((x, i) => [x.slug, i]));
  return data.toSorted((a, b) => (position.get(a.slug) ?? Infinity) - (position.get(b.slug) ?? Infinity));
}
