export const corridor = {
  spacing: 8,
  width: 10,
  height: 6,
  exhibitOffset: 3,
  startMargin: 10,
  endMargin: 16,
  wallMinOpacity: 0.12,
  stripHeight: 0.03,
  renderRadius: 5,
  lightNeighbours: 2,
};

export const camera = {
  fov: 45,
  portraitAspect: 1.3,
  maxFov: 80,
  near: 0.1,
  far: 140,
  eyeHeight: 1.65,
  targetHeight: 1.7,
  lateral: -0.7,
  viewDistance: 4.4,
  doorDistance: 7.5,
  doorLookAhead: 8,
  startDistance: 7,
  glideSeconds: 1.9,
  parallaxYaw: 0.07,
  parallaxPitch: 0.04,
  parallaxDamping: 3,
  breatheAmplitude: 0.012,
  breatheSpeed: 0.7,
};

export const exhibit = {
  pedestal: { width: 0.8, height: 1, depth: 0.8 },
  glassCase: { width: 0.72, height: 0.82, depth: 0.72 },
  objectHeight: 1.42,
  objectScale: 1,
  spinSpeed: 0.25,
  panel: { width: 1.6, height: 1, y: 2.35, frame: 0.04 },
  spot: { angle: 0.3, penumbra: 0.75, idle: 22, active: 70, distance: 12, decay: 2, damping: 4 },
  beam: { opacity: 0.1, radius: 0.85 },
  open: { distance: 1.7, shift: 0.35, scale: 1.8, damping: 5 },
  drag: { speed: 1.4, polar: 0.6 },
  hologram: { glow: 1.3, fillOpacity: 0.07, wireOpacity: 0.85, flickerSpeed: 11, flickerDepth: 0.3 },
};

export const door = { width: 2.4, height: 3.4, frame: 0.05, glow: 1.4, light: 5, plateY: 4.1 };

export const dust = { high: 110, low: 36, radius: 0.55, size: 22, rise: 0.05, sway: 0.08, opacity: 0.55 };

export const floor = {
  reflector: {
    resolution: 1024,
    blurX: 400,
    blurY: 100,
    mixBlur: 1,
    mixStrength: 14,
    roughness: 0.85,
    metalness: 0.4,
    depthScale: 1,
    minDepthThreshold: 0.4,
    maxDepthThreshold: 1.4,
  },
  ruler: { tickWidth: 1.2, tickDepth: 0.02, labelOffset: 1.05, labelWidth: 0.8, labelHeight: 0.3, opacity: 0.7 },
};

export const lighting = { hemisphere: 0.3, environment: 0.5, fogNear: 14, fogFar: 46 };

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
  bloom: { threshold: 1, intensity: 0.9, radius: 0.7 },
  ao: { radius: 0.8, intensity: 2.4, falloff: 0.6 },
  dof: { range: 1.2, bokeh: 4, damping: 4 },
  noise: 0.035,
  vignette: { offset: 0.25, darkness: 0.8 },
};

export const modelsPath = "/models";

export const hud = { ease: [0.16, 1, 0.3, 1] as const, reveal: 0.4, panel: 0.6, reducedReveal: 0.15, shift: 8, clockTick: 1000 };

export const memory = { initial: 1, min: 0, drainPerSecond: 0.0015, refill: 0.06 };

export const guide = {
  rate: 0.95,
  pitch: 1,
  voices: { fr: "fr-FR", en: "en-US" },
  storageKey: "humanity2050.muted",
  orb: {
    offset: [0.3, -0.42, -1.8] as const,
    radius: 0.028,
    halo: 0.22,
    haloOpacity: 0.7,
    glow: 4,
    pulseSpeed: 7,
    pulseDepth: 0.3,
    floatSpeed: 0.8,
    floatAmplitude: 0.012,
    light: { idle: 0.3, open: 2.5, distance: 4, damping: 3 },
  },
};
