export const corridor = {
  spacing: 8,
  width: 10,
  height: 5.6,
  exhibitOffset: 3,
  startMargin: 7,
  doorGap: 12,
  endMargin: 16,
  baseboard: 0.12,
  pilaster: { width: 0.5, depth: 0.14 },
  beam: { width: 0.35, depth: 0.22 },
  lightStrip: { width: 0.16, inset: 2.4 },
  renderRadius: 5,
  lightNeighbours: 2,
};

/** Entrance hall in front of the gallery: the visitor arrives here through glass doors. */
export const lobby = {
  width: 18,
  depth: 16,
  height: 7.6,
  entry: 6.5,
  arrive: 1.2,
  doors: { width: 4.4, height: 3.2 },
  desk: { x: -5.6, z: 0.62, width: 1, length: 4.2, height: 1.08 },
  benches: [-3.4, 3.4],
  bench: { width: 0.55, length: 2.2, height: 0.45 },
  title: { height: 0.9, sign: 1.15 },
};

export const camera = { fov: 50, portraitAspect: 1.3, maxFov: 82, near: 0.1, far: 220, eyeHeight: 1.65 };

export const exhibit = {
  pedestal: { width: 0.8, height: 1, depth: 0.8 },
  glassCase: { width: 0.72, height: 0.82, depth: 0.72 },
  objectHeight: 1.42,
  objectScale: 1,
  spinSpeed: 0.25,
  panel: { width: 1.6, height: 1, y: 2.35, frame: 0.04 },
  spot: { angle: 0.32, penumbra: 0.7, idle: 30, active: 80, distance: 12, decay: 2, damping: 4 },
  beam: { opacity: 0.045, radius: 0.85 },
  open: { distance: 1.7, size: 0.8, light: 4, sheet: 1 / 2, panel: { sm: 448, lg: 512 }, breakpoints: { sm: 640, lg: 1024 } },
  drag: { speed: 1.4, polar: 0.6 },
  hologram: { glow: 1.3, fillOpacity: 0.07, wireOpacity: 0.85, flickerSpeed: 11, flickerDepth: 0.3 },
};

/** The exit at the end of the gallery: double doors under a lit exit sign. */
export const door = {
  width: 2.4,
  height: 2.7,
  depth: 0.5,
  surround: 0.12,
  glass: { width: 0.7, height: 1.1, y: 1.65 },
  sign: { y: 3.05, width: 0.95, height: 0.34 },
  light: 1.6,
  swing: 1.45,
  promptDistance: 4.5,
  facing: 0.5,
};

export const hologram = {
  side: 1.15,
  toward: 0.35,
  height: 1.78,
  fadeIn: 1.4,
  fadeOut: 0.6,
  reduced: 0.2,
  opacity: 0.9,
  glow: 1.6,
  fresnel: 2.2,
  scanlines: 140,
  scanSpeed: 4,
  flicker: 0.12,
  sway: 0.02,
  pulse: { speed: 6, depth: 0.45 },
  disc: { radius: 0.5, opacity: 0.8 },
};

export const dust = { high: 110, low: 36, radius: 0.55, size: 22, rise: 0.05, sway: 0.08, opacity: 0.55 };

export const floor = {
  reflector: {
    resolution: 512,
    blurX: 300,
    blurY: 120,
    mixBlur: 1,
    mixStrength: 2.2,
    roughness: 0.55,
    metalness: 0.15,
    depthScale: 1,
    minDepthThreshold: 0.4,
    maxDepthThreshold: 1.4,
  },
  tile: 1.6,
  ruler: { tickWidth: 1.2, tickDepth: 0.02, labelOffset: 1.05, labelWidth: 0.8, labelHeight: 0.3, opacity: 0.9 },
};

export const lighting = { hemisphere: 1.25, ambient: 0.25, environment: 0.55, ceiling: 3.2, fogNear: 34, fogFar: 120, exposure: 1 };

export const stars = { high: 2500, low: 800, radius: 60, depth: 40, size: 1.6, opacity: 0.85 };

export const quality = {
  lowCores: 4,
  lowMemory: 4,
  smallScreen: 768,
  fpsDecline: 40,
  fpsIncline: 55,
  minPerformance: 0.5,
  maxDpr: { high: 1.75, low: 1.25 },
};

export const effects = {
  bloom: { threshold: 1.15, intensity: 0.7, radius: 0.65 },
  dof: { range: 1.2, bokeh: 4, damping: 4 },
  noise: 0.035,
  vignette: { offset: 0.3, darkness: 0.55 },
};

export const modelsPath = "/models";

export const hud = { ease: [0.16, 1, 0.3, 1] as const, reveal: 0.4, panel: 0.6, reducedReveal: 0.15, shift: 8, clockTick: 1000 };

export const memory = { initial: 1, min: 0, drainPerSecond: 0.0015, refill: 0.06 };

export const guide = {
  speakers: { guide: { rate: 0.95, pitch: 1 }, ai: { rate: 0.86, pitch: 0.55 } },
  voices: { fr: "fr-FR", en: "en-US" },
  storageKey: "humanity2050.muted",
  reading: { perChar: 0.065, min: 1.8, max: 12 },
  orb: {
    offset: [0.66, -0.42, -1.8] as const,
    radius: 0.022,
    halo: 0.14,
    haloOpacity: 0.55,
    glow: 2.2,
    pulseSpeed: 7,
    pulseDepth: 0.3,
    floatSpeed: 0.8,
    floatAmplitude: 0.012,
    light: { idle: 0.3, open: 2.5, distance: 4, damping: 3 },
  },
};
