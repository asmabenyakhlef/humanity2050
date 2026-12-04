"use client";

export const stage = { dim: 1, door: 0, fov: 0, outside: 0, lamps: 1, alarm: 0 };

export function resetStage() {
  stage.dim = 1;
  stage.door = 0;
  stage.fov = 0;
  stage.outside = 0;
  stage.lamps = 1;
  stage.alarm = 0;
}
