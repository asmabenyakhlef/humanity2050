import "server-only";

/** Cache tags for "use cache" data; a rebuild or redeploy refreshes them after `npm run seed`. */
export const CACHE_TAGS = { events: "events" } as const;
