import { corridor, lobby } from "@/config/museum";
import { street } from "@/config/story";
import { lobbyBack, wallStart, type Stop } from "./corridor";
import type { StreetLayout } from "./street";

/**
 * Where the visitors stand and walk. A figure faces +z at yaw 0; yaw π/2 faces +x.
 * Walkers go back and forth between a and b. Deterministic: the same museum every visit.
 */
export type Path = { ax: number; az: number; bx: number; bz: number; speed: number };
export type Person = { variant: number; scale: number; seed: number; x: number; z: number; yaw: number; path?: Path };

export const PERSON_RADIUS = 0.3;
const VARIANTS = 10;

const random = (seed: number) => {
  const x = Math.sin(seed * 91.7 + 13.1) * 43758.5453;
  return x - Math.floor(x);
};

function person(seed: number, x: number, z: number, yaw: number, path?: Path): Person {
  return { variant: Math.floor(random(seed) * VARIANTS), scale: 0.92 + random(seed + 7) * 0.16, seed, x, z, yaw, path };
}

const faceX = (direction: number) => (direction > 0 ? Math.PI / 2 : -Math.PI / 2);

export function museumCrowd(stops: Stop[]): Person[] {
  const front = wallStart(stops);
  const back = lobbyBack(stops);
  const center = (front + back) / 2;
  const half = corridor.width / 2;
  const people: Person[] = [
    person(1, lobby.desk.x - 0.85, front + lobby.depth * lobby.desk.z, Math.PI / 2),
    person(2, -2.6, front + 4.2, Math.PI),
    person(3, -1.9, front + 4.6, Math.PI + 0.25),
    person(4, 3.1, front + 4.8, Math.PI - 0.3),
    ...lobby.benches.map((x, i) => person(5 + i, x + Math.sign(x) * 0.9, center - 0.6, faceX(-x))),
    person(8, -6, front + 9.5, 0, { ax: -6.5, az: front + 9.5, bx: 6.5, bz: front + 9.5, speed: 1 }),
  ];
  stops.forEach((stop, i) => {
    if (stop.type !== "exhibit") return;
    const { side, z } = stop;
    const seed = 100 + i * 10;
    if (i % 3 === 0) people.push(person(seed, side * (corridor.exhibitOffset - 1.3), z + 0.35, faceX(side)));
    if (i % 3 === 1) people.push(person(seed + 1, -side * (half - 1.5), z - 0.2, faceX(-side)));
    if (i % 4 === 2) {
      people.push(person(seed + 2, -side * (half - 1.6), z + 0.35, faceX(-side) + 0.2));
      people.push(person(seed + 3, -side * (half - 1.7), z - 0.5, faceX(-side) - 0.2));
    }
    if (i % 4 === 3) {
      const lane = (i % 8 === 3 ? 1 : -1) * 1.25;
      people.push(person(seed + 4, lane, z, Math.PI, { ax: lane, az: z + 5, bx: lane, bz: z - 11, speed: 0.85 + random(seed) * 0.35 }));
    }
  });
  return people;
}

export function streetCrowd(l: StreetLayout): Person[] {
  const near = l.face - 1.6;
  const nearOuter = l.curb + 1.5;
  const far = l.farCurb - street.farPavement / 2;
  const walk = (seed: number, z: number, from: number, to: number, speed: number) =>
    person(seed, from, z, 0, { ax: from, az: z, bx: to, bz: z, speed });
  return [
    walk(301, near, -28, 30, 1.1),
    walk(302, nearOuter, 26, -30, 1.25),
    walk(303, near, 14, 40, 0.95),
    walk(304, far, -36, 34, 1.15),
    walk(305, far + 0.8, 30, -34, 1),
    person(306, -11.6, nearOuter - 0.3, Math.PI / 2),
    person(307, -10.7, nearOuter - 0.2, -Math.PI / 2),
  ];
}
