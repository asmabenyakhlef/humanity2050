import { space } from "@/config/space";
import { futureOf, type MuseumExhibit } from "./corridor";

export type Point = { x: number; y: number; z: number };
export type PathPoint = Point & { exhibit: MuseumExhibit; year: number };

const { path, portal, fly, start } = space;

export function buildPath(exhibits: MuseumExhibit[]): PathPoint[] {
  return futureOf(exhibits).map((exhibit, i) => ({
    exhibit,
    year: exhibit.year,
    x: Math.sin(i * path.frequency) * path.sway,
    y: Math.sin(i * path.frequency * 0.7) * path.rise,
    z: -i * path.spacing,
  }));
}

export function portalOf(points: PathPoint[]): Point {
  const last = points.at(-1);
  return { x: last?.x ?? 0, y: last?.y ?? 0, z: (last?.z ?? 0) - portal.distance };
}

export function boundsOf(points: Point[]): { min: Point; max: Point } {
  const all = [...points, { x: 0, y: start.y, z: start.z }];
  const pick = (axis: keyof Point, f: (...values: number[]) => number) => f(...all.map((p) => p[axis]));
  return {
    min: { x: pick("x", Math.min) - fly.bounds, y: pick("y", Math.min) - fly.bounds, z: pick("z", Math.min) - fly.bounds },
    max: { x: pick("x", Math.max) + fly.bounds, y: pick("y", Math.max) + fly.bounds, z: pick("z", Math.max) + fly.bounds },
  };
}
