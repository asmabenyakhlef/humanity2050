import { door } from "@/config/museum";
import { street } from "@/config/story";
import type { Box } from "./corridor";

/**
 * The street outside the exit, measured from the door: the museum's outer wall, its pavement, the road
 * (a curb lower), the far pavement and the buildings across. The street runs along x.
 */
export function streetLayout(doorZ: number) {
  const face = doorZ - door.depth / 2;
  const curb = face - street.pavement;
  const farCurb = curb - street.road;
  const front = farCurb - street.farPavement;
  const half = street.length / 2;
  const lamps: number[] = [];
  for (let x = -half + street.lamps.spacing / 2; x < half; x += street.lamps.spacing) lamps.push(x);
  return { face, curb, farCurb, front, half, lamps, lampZ: curb + 0.5, carZ: curb - street.car.width / 2 - 0.35 };
}

export type StreetLayout = ReturnType<typeof streetLayout>;

/** Lamp posts and parked cars. */
export function streetObstacles(l: StreetLayout): Box[] {
  const { car } = street;
  return [
    ...l.lamps.map((x) => ({ x, z: l.lampZ, hx: 0.12, hz: 0.12 })),
    ...street.cars.map((c) => ({ x: c.x, z: l.carZ, hx: car.length / 2, hz: car.width / 2 })),
  ];
}

/** Keeps a point between the museum wall and the buildings across, and away from the street's ends. */
export function confineStreet(p: { x: number; z: number }, radius: number, l: StreetLayout) {
  p.z = Math.min(Math.max(p.z, l.front + radius), l.face - street.facade.depth - radius);
  const limit = l.half - street.lamps.spacing - radius;
  p.x = Math.min(Math.max(p.x, -limit), limit);
}

/** Is this point on the road (a curb lower than the pavements)? */
export const onRoad = (z: number, l: StreetLayout) => z < l.curb && z > l.farCurb;
