import { corridor, door, exhibit, lobby } from "@/config/museum";
import { doorZ, lobbyBack, pushOut, wallStart, type Box, type Stop } from "./corridor";

const half = corridor.width / 2;
const lobbyHalf = lobby.width / 2;

/** Everything the visitor can bump into: pedestals, the door wall, the lobby's furniture and wall returns. */
export function obstacles(stops: Stop[]): Box[] {
  const front = wallStart(stops);
  const back = lobbyBack(stops);
  const z = doorZ(stops);
  const side = (half - door.width / 2) / 2;
  const returns = (lobbyHalf - half) / 2;
  const pedestals = stops.flatMap((s): Box[] =>
    s.type === "exhibit" ? [{ x: s.side * corridor.exhibitOffset, z: s.z, hx: exhibit.pedestal.width / 2, hz: exhibit.pedestal.depth / 2 }] : [],
  );
  const { desk, bench } = lobby;
  const center = (front + back) / 2;
  return [
    ...pedestals,
    ...[-1, 1].map((s) => ({ x: s * (half - side), z, hx: side, hz: door.depth / 2 })),
    ...[-1, 1].map((s) => ({ x: s * (half + returns), z: front, hx: returns, hz: 0.2 })),
    { x: desk.x, z: front + lobby.depth * desk.z, hx: desk.width / 2, hz: desk.length / 2 },
    ...lobby.benches.map((x) => ({ x, z: center - 1, hx: bench.width / 2, hz: bench.length / 2 })),
  ];
}

export type Bounds = { front: number; back: number; split: number };

export const boundsOf = (stops: Stop[], radius: number, trigger: number): Bounds => ({
  front: doorZ(stops) + trigger,
  back: lobbyBack(stops) - radius,
  split: wallStart(stops),
});

/** Keeps a point inside the lobby or the gallery, whichever it is in, and out of every obstacle. */
export function confine(p: { x: number; z: number }, radius: number, bounds: Bounds, boxes: Box[]) {
  p.z = Math.min(Math.max(p.z, bounds.front), bounds.back);
  for (const box of boxes) pushOut(p, radius, box);
  const limit = (p.z > bounds.split ? lobbyHalf : half) - radius;
  p.x = Math.min(Math.max(p.x, -limit), limit);
}

/** Steps a point around people (circles), so the visitor brushes past them instead of walking through. */
export function avoid(p: { x: number; z: number }, radius: number, people: { x: number; z: number }[], personRadius: number) {
  const min = radius + personRadius;
  for (const c of people) {
    const dx = p.x - c.x;
    const dz = p.z - c.z;
    const d = Math.hypot(dx, dz);
    if (d >= min || d < 1e-6) continue;
    p.x = c.x + (dx / d) * min;
    p.z = c.z + (dz / d) * min;
  }
}
