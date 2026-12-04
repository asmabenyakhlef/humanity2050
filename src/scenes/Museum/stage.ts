"use client";

/**
 * Per-frame values shared between the sequences that drive them and the parts that react to them.
 * Plain mutable numbers read in useFrame: no React state, no re-render.
 * - dim: museum light level (1 = galleries lit, 0 = dark)
 * - door: how far the exit door's leaves have swung open (0..1)
 * - fov: extra degrees added to the lens (running, the dolly through the door)
 * - outside: 0 inside the museum, 1 out on the street (sky, haze and light blend between the two)
 * - lamps: street lamp level (they flicker and die when the ship arrives)
 * - alarm: passers-by stop and look up (0..1)
 */
export const stage = { dim: 1, door: 0, fov: 0, outside: 0, lamps: 1, alarm: 0 };

export function resetStage() {
  stage.dim = 1;
  stage.door = 0;
  stage.fov = 0;
  stage.outside = 0;
  stage.lamps = 1;
  stage.alarm = 0;
}
