import type { ArtifactKind } from "@/config/artifacts";
import { camera, corridor, exhibit as exhibitConfig } from "@/config/museum";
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

export type Vec3 = [number, number, number];
export type View = { position: Vec3; target: Vec3 };
export type Side = 1 | -1;

export type Stop =
  | { type: "exhibit"; exhibit: MuseumExhibit; side: Side; z: number; year: number; view: View }
  | { type: "door"; z: number; year: number; view: View };

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

function exhibitView(side: Side, z: number): View {
  return {
    position: [side * camera.lateral, camera.eyeHeight, z + camera.viewDistance],
    target: [side * corridor.exhibitOffset, camera.targetHeight, z],
  };
}

function doorView(z: number): View {
  return {
    position: [0, camera.eyeHeight, z + camera.doorDistance],
    target: [0, camera.eyeHeight, z - camera.doorLookAhead],
  };
}

export function buildStops(exhibits: MuseumExhibit[]): Stop[] {
  const past = exhibits.filter((e) => e.kind === "historical");
  const future = exhibits.filter((e) => e.kind === "speculative");
  const doorYear = clamp(PRESENT_YEAR + 0.5, past.at(-1)?.year ?? -Infinity, future[0]?.year ?? Infinity);
  const ordered = [...past, null, ...future];

  return ordered.map((exhibit, index): Stop => {
    const z = -index * corridor.spacing;
    if (!exhibit) return { type: "door", z, year: doorYear, view: doorView(z) };
    const side: Side = index % 2 === 0 ? -1 : 1;
    return { type: "exhibit", exhibit, side, z, year: exhibit.year, view: exhibitView(side, z) };
  });
}

export function startView(stops: Stop[]): Vec3 {
  const first = stops[0]?.view.position ?? [0, camera.eyeHeight, 0];
  return [0, camera.eyeHeight, first[2] + camera.startDistance];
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

export function wallOpacity(stops: Stop[], index: number): number {
  const doorIndex = stops.findIndex((s) => s.type === "door");
  const futureCount = stops.length - 1 - doorIndex;
  if (index <= doorIndex || futureCount <= 0) return 1;
  const progress = (index - doorIndex) / futureCount;
  return 1 - (1 - corridor.wallMinOpacity) * progress;
}

export const withinRadius = (i: number, index: number, radius: number) => Math.abs(i - index) <= radius;

export function openOffset(view: View, origin: Vec3): Vec3 {
  const [px, py, pz] = view.position;
  const [tx, ty, tz] = view.target;
  const length = Math.hypot(tx - px, ty - py, tz - pz) || 1;
  const [fx, fy, fz] = [(tx - px) / length, (ty - py) / length, (tz - pz) / length];
  const side = Math.hypot(fz, fx) || 1;
  const { distance, shift } = exhibitConfig.open;
  return [
    px + fx * distance + (fz / side) * shift - origin[0],
    py + fy * distance - origin[1],
    pz + fz * distance - (fx / side) * shift - origin[2],
  ];
}
