export const walk = {
  speed: 2.6,
  run: 6.8,
  accelerate: 7,
  decelerate: 9,
  sensitivity: 0.0022,
  dragSensitivity: 0.005,
  touchTurn: 1.6,
  pitchLimit: 1.2,
  radius: 0.35,
  nearDistance: 3.4,
  facing: 0.55,
  maxDelta: 0.1,
  bob: { height: 0.028, sway: 0.012, stride: 1.9 },
  runFov: 6,
  fovDamping: 4,
};

/** The FUTURE door: align → dim and open → walk through the light → white-out. Seconds. */
export const doorSequence = {
  align: 1.6,
  open: 2.4,
  through: 2.2,
  white: 0.9,
  reduced: 0.8,
  trigger: 1.1,
  standOff: 3.4,
  pastDoor: 3,
  lookUp: 0.06,
  dim: 0.22,
  fov: 10,
};

export const ship = { radius: 3.2, thickness: 0.8, ring: 3.35, ringTube: 0.06, lights: 12, glow: 3, spin: 0.15, beamTop: 1.1, beamBottom: 2.4, beamOpacity: 0.35 };

export const warp = { count: 420, inner: 0.8, radius: 7, depth: 90, length: 14, speed: 70, glow: 2.5 };
export const space = {
  far: 1300,
  ambient: 0.22,
  stars: { high: 4200, low: 1600, radius: 800, depth: 300 },
  start: { y: 0, z: 12 },
  fly: { speed: 7, damping: 2.5, bounds: 24, pull: 1.6, nearDistance: 4.5, facing: 0.6 },
  path: { spacing: 11, sway: 5, rise: 2.2, frequency: 0.5 },
  platform: { radius: 0.9, height: 0.12, drop: 1.1, ring: 0.95, bob: 0.12, bobSpeed: 0.7 },
  label: { y: 1.5, width: 1.4, height: 0.45 },
  portal: { distance: 16, radius: 2.4, tube: 0.07, trigger: 2, spin: 0.25, glow: 2.4 },
  sun: { position: { x: -160, y: 60, z: -380 }, radius: 26, glow: 3, halo: 4, light: 3.2 },
  earth: { position: { x: 62, y: -14, z: -95 }, radius: 18, spin: 0.025, clouds: 0.035, cloudScale: 1.025, tilt: 0.41 },
  earthColors: { ocean: "#0b2a4a", deep: "#061528", land: "#3f6b3a", desert: "#a58a5c", ice: "#e8eef2", cloud: "#f4f6f8", atmosphere: "#5ab0ff" },
  planets: [
    { radius: 4, orbit: 70, speed: 0.03, phase: 0.6, color: "#b6623a", ring: false },
    { radius: 7, orbit: 120, speed: 0.018, phase: 2.2, color: "#c9a46a", ring: true },
    { radius: 3, orbit: 165, speed: 0.012, phase: 4.1, color: "#6d8fb0", ring: false },
    { radius: 9, orbit: 230, speed: 0.008, phase: 5.3, color: "#5a6c9a", ring: false },
    { radius: 2.4, orbit: 290, speed: 0.006, phase: 1.4, color: "#9a8f86", ring: false },
  ],
  ring: { inner: 1.45, outer: 2.35, tilt: 0.45, opacity: 0.6 },
};

/** Arrival through the lobby's glass doors. Seconds. */
export const intro = { walk: 4.6, fade: 1.8, pitch: 0.24, reduced: 0.6 };

/** Arrival on the other side of the FUTURE door: white light thins into the warp, then space. */
export const arrival = { white: 1.4, warp: 2.2, ship: { x: -10, y: 3.5, z: -34, drift: 0.35 } };

export const ending = { flash: 1.4, silence: 1.6, line: 1.8, reveal: 1.2, reducedReveal: 0.2 };

export const sound = {
  master: 0.8,
  fade: 1.2,
  corridor: { volume: 0.12, notes: [55, 82.5, 110.4], filter: 520, lfo: 0.07, lfoDepth: 160 },
  space: { volume: 0.14, notes: [41.2, 61.7, 82.6], filter: 320, air: 0.06, airFrequency: 900, lfo: 0.05, lfoDepth: 0.3 },
  whoosh: { volume: 0.35, low: 180, high: 2200 },
  hum: { volume: 0.18, frequency: 55, filter: 420, duration: 2.4 },
  click: { volume: 0.12, frequency: 1400, duration: 0.05 },
};
