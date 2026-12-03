import type { MuseumEvent } from "@/schemas/event";

/** The "sources awaiting verification" note is for historical drafts only; speculative records carry the speculative notice instead. */
export const showsDraftNote = (event: Pick<MuseumEvent, "kind" | "status">) =>
  event.kind === "historical" && event.status === "draft";

/** [year, events][] in input order (inputs are already chronological). */
export function groupByYear(events: MuseumEvent[]): [number, MuseumEvent[]][] {
  const years = new Map<number, MuseumEvent[]>();
  for (const event of events) {
    const year = Number(event.date.slice(0, 4));
    years.set(year, [...(years.get(year) ?? []), event]);
  }
  return [...years];
}
