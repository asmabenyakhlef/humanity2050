"use client";

/**
 * Per-frame values shared between the sequences that drive them and the parts that react to them.
 * Plain mutable numbers read in useFrame: no React state, no re-render.
 * - dim: museum light level (1 = galleries lit, 0 = dark)
 * - door: how far the FUTURE door panels have slid open (0..1)
 * - flood: brightness of the light behind the door (0..1)
 * - fov: extra degrees added to the lens (running, the dolly through the door)
 */
export const stage = { dim: 1, door: 0, flood: 0, fov: 0 };

export function resetStage() {
  stage.dim = 1;
  stage.door = 0;
  stage.flood = 0;
  stage.fov = 0;
}
