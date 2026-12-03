import "server-only";
import { yearOf } from "@/lib/date";
import type { EventKind, MuseumEvent } from "@/schemas/event";
import type { Exhibition } from "@/schemas/exhibition";
import { getValidatedSeed } from "@/server/seedData";
import { loadEvents, loadExhibitions } from "./source";

// Rooms and tours, built on the cached loaders (MongoDB, validated seed as fallback).

export type Room = Exhibition & { kinds: EventKind[]; count: number; years: { from: number; to: number } | null };

const roomOf = (exhibition: Exhibition, events: MuseumEvent[]): Room => {
  const years = events.map((e) => yearOf(e.date));
  return {
    ...exhibition,
    kinds: events.map((e) => e.kind),
    count: events.length,
    years: years.length ? { from: Math.min(...years), to: Math.max(...years) } : null,
  };
};

/** Events of a room in chronological order (history before speculation follows from the dates). */
const eventsIn = (exhibition: Exhibition, events: MuseumEvent[]) => events.filter((e) => exhibition.eventSlugs.includes(e.slug));

/** All rooms: permanent collection first, then temporary exhibitions, each in curated order. */
export async function getRooms(): Promise<Room[]> {
  const [events, exhibitions] = await Promise.all([loadEvents(), loadExhibitions()]);
  return exhibitions
    .map((x) => roomOf(x, eventsIn(x, events)))
    .sort((a, b) => Number(a.type === "temporary") - Number(b.type === "temporary"));
}

export async function getRoomSlugs(): Promise<string[]> {
  return (await loadExhibitions()).map((x) => x.slug);
}

export async function getRoom(slug: string): Promise<{ room: Room; events: MuseumEvent[] } | null> {
  const [events, exhibitions] = await Promise.all([loadEvents(), loadExhibitions()]);
  const exhibition = exhibitions.find((x) => x.slug === slug);
  if (!exhibition) return null;
  const roomEvents = eventsIn(exhibition, events);
  return { room: roomOf(exhibition, roomEvents), events: roomEvents };
}

export type TourStopData = { event: MuseumEvent; room: Exhibition | null; narration: MuseumEvent["summary"] | null };

/** The global tour (editorial, from content/seed/tour.ts) resolved against current data; missing records are skipped. */
export async function getTour(): Promise<TourStopData[]> {
  const [events, exhibitions] = await Promise.all([loadEvents(), loadExhibitions()]);
  return getValidatedSeed().tour.flatMap((stop) => {
    const event = events.find((e) => e.slug === stop.event);
    if (!event) return [];
    return [{ event, room: exhibitions.find((x) => x.slug === stop.room) ?? null, narration: stop.narration ?? null }];
  });
}
