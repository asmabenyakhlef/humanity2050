import type { ArtifactKind } from "@/config/artifacts";
import { camera, corridor, door, exhibit } from "@/config/museum";
import type { Domain, EventKind } from "@/schemas/event";
import { PRESENT_YEAR } from "./timeline";

export type MuseumExhibit = {
  slug: string;
  kind: EventKind;
  year: number;
  label: string;
  title: string;
  artifact: ArtifactKind;
  date: string;
  dateLabel: string;
  summary: string;
  body: string;
  domains: Domain[];
  sources: { title: string; publisher: string; url: string }[];
};

export type Side = 1 | -1;
export type Box = { x: number; z: number; hx: number; hz: number };

export type Stop =
  | { type: "exhibit"; exhibit: MuseumExhibit; side: Side; z: number; year: number }
  | { type: "door"; z: number; year: number };

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export const pastOf = (exhibits: MuseumExhibit[]) => exhibits.filter((e) => e.kind === "historical");
export const futureOf = (exhibits: MuseumExhibit[]) => exhibits.filter((e) => e.kind === "speculative");

export function buildStops(exhibits: MuseumExhibit[]): Stop[] {
  const past = pastOf(exhibits);
  const stops: Stop[] = past.map((item, index) => ({
    type: "exhibit",
    exhibit: item,
    side: index % 2 === 0 ? -1 : 1,
    z: -index * corridor.spacing,
    year: item.year,
  }));
  return [...stops, { type: "door", z: -past.length * corridor.spacing, year: PRESENT_YEAR }];
}

export const doorZ = (stops: Stop[]) => stops.at(-1)?.z ?? 0;
export const startZ = (stops: Stop[]) => (stops[0]?.z ?? 0) + camera.startDistance;
export const wallStart = (stops: Stop[]) => (stops[0]?.z ?? 0) + corridor.startMargin;
export const nearestStop = (stops: Stop[], z: number) => clamp(Math.round(-z / corridor.spacing), 0, Math.max(stops.length - 1, 0));
export const withinRadius = (i: number, index: number, radius: number) => Math.abs(i - index) <= radius;

export function yearAt(stops: { z: number; year: number }[], z: number): number {
  const after = stops.findIndex((s) => s.z <= z);
  if (after <= 0) return stops[0]?.year ?? PRESENT_YEAR;
  const a = stops[after - 1];
  const b = stops[after];
  if (!a || !b) return PRESENT_YEAR;
  return a.year + ((b.year - a.year) * (a.z - z)) / (a.z - b.z);
}

export function rulerMarks(stops: Stop[]): { year: number; z: number }[] {
  const first = stops[0];
  const last = stops.at(-1);
  if (!first || !last) return [];
  const marks = [];
  for (let year = Math.ceil(first.year); year <= Math.floor(last.year); year++) {
    const next = stops.findIndex((s) => s.year >= year);
    const after = stops[next];
    const before = stops[next - 1] ?? after;
    if (!after || !before) continue;
    const span = after.year - before.year;
    const t = span > 0 ? (year - before.year) / span : 0;
    marks.push({ year, z: before.z + (after.z - before.z) * t });
  }
  return marks;
}

export function obstacles(stops: Stop[]): Box[] {
  const half = corridor.width / 2;
  const side = (half - door.width / 2) / 2;
  const z = doorZ(stops);
  const pedestals = stops.flatMap((s): Box[] =>
    s.type === "exhibit" ? [{ x: s.side * corridor.exhibitOffset, z: s.z, hx: exhibit.pedestal.width / 2, hz: exhibit.pedestal.depth / 2 }] : [],
  );
  return [...pedestals, ...[-1, 1].map((s) => ({ x: s * (half - side), z, hx: side, hz: door.depth / 2 }))];
}

export function pushOut(p: { x: number; z: number }, radius: number, box: Box) {
  const cx = clamp(p.x, box.x - box.hx, box.x + box.hx);
  const cz = clamp(p.z, box.z - box.hz, box.z + box.hz);
  const dx = p.x - cx;
  const dz = p.z - cz;
  const d2 = dx * dx + dz * dz;
  if (d2 >= radius * radius) return;
  if (d2 > 1e-8) {
    const d = Math.sqrt(d2);
    p.x = cx + (dx / d) * radius;
    p.z = cz + (dz / d) * radius;
  } else if (box.hx - Math.abs(p.x - box.x) < box.hz - Math.abs(p.z - box.z)) {
    p.x = box.x + Math.sign(p.x - box.x || 1) * (box.hx + radius);
  } else {
    p.z = box.z + Math.sign(p.z - box.z || 1) * (box.hz + radius);
  }
}
