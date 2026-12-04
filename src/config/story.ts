/** The second act: out of the museum, onto the street, taken by the ship, told the future. Seconds and meters. */

/** Leaving through the exit door: align with it → the doors swing open → walk out onto the pavement. */
export const exit = { align: 1.4, open: 1.6, out: 2.8, reduced: 0.8, trigger: 1.1, standOff: 3, outside: 3.6, close: 1.8, look: { yaw: 0.55, pitch: 0.14 } };

/** The street behind the museum, measured from the exit door (z grows toward the museum). */
export const street = {
  calm: 5.5,
  pavement: 5,
  road: 12,
  farPavement: 5,
  length: 120,
  facade: { height: 13, depth: 0.6 },
  buildings: { width: { min: 10, max: 18 }, height: { min: 7, max: 19 }, depth: 14, gap: 1.2, setback: 4 },
  windows: { columns: 8, rows: 14, lit: 0.3, cell: { width: 2.4, height: 3.2 }, glow: 0.55 },
  lamps: { spacing: 16, height: 6.2, arm: 1.1, intensity: 26, distance: 24, pool: 7 },
  car: { length: 4.4, width: 1.85, height: 0.75, cabin: 0.6, wheel: 0.34 },
  cars: [
    { x: -9, color: 0 },
    { x: 7, color: 1 },
    { x: 19, color: 2 },
  ],
  carColors: ["#6b1f24", "#20384f", "#b9b4aa"],
  tailLight: "#c4261d",
  hemisphere: 1.7,
  ambient: 0.3,
  environment: 0.35,
  moon: { x: -40, y: 60, z: -150, radius: 4 },
  fogNear: 24,
  fogFar: 110,
};

/** The ship comes down over the street, its beam takes the visitor up. */
export const abduction = {
  flicker: 1.6,
  descend: 3.2,
  beam: 1,
  lift: 3,
  white: 1,
  reduced: 1,
  start: 140,
  hover: 15,
  ahead: 5,
  lookUp: 1.05,
  flickerRate: 12,
};

/** Inside the ship: the AI speaks, line by line, before the jump to the future. */
export const contact = { pause: 0.7, perChar: 0.06, minLine: 2.6, maxLine: 14, orb: { distance: 3.2, radius: 0.32, glow: 3.5 } };
