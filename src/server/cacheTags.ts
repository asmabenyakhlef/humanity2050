import "server-only";

/** Cache tags for "use cache" data; revalidated by POST /api/revalidate after `npm run seed`. */
export const CACHE_TAGS = { events: "events", exhibitions: "exhibitions" } as const;
export type CacheTag = (typeof CACHE_TAGS)[keyof typeof CACHE_TAGS];
