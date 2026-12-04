"use client";

import { walk } from "@/config/space";

const codes = {
  forward: ["KeyW", "ArrowUp"],
  back: ["KeyS", "ArrowDown"],
  left: ["KeyA", "ArrowLeft"],
  right: ["KeyD", "ArrowRight"],
  run: ["ShiftLeft", "ShiftRight"],
};
const moveCodes = Object.values(codes).flat();

export type TouchControl = "forward" | "back" | "left" | "right" | "run";

const keys = new Set<string>();
const touch: Record<TouchControl, boolean> = { forward: false, back: false, left: false, right: false, run: false };
const look = { yaw: 0, pitch: 0 };

const held = (list: string[]) => list.some((code) => keys.has(code));

export const isMoveKey = (code: string) => moveCodes.includes(code);
export const pressKey = (code: string) => keys.add(code);
export const releaseKey = (code: string) => keys.delete(code);
export const setTouch = (control: TouchControl, on: boolean) => {
  touch[control] = on;
};

export function clearInput() {
  keys.clear();
  touch.forward = touch.back = touch.left = touch.right = touch.run = false;
}

export const forwardAxis = () => Number(held(codes.forward) || touch.forward) - Number(held(codes.back) || touch.back);
export const strafeAxis = () => Number(held(codes.right)) - Number(held(codes.left));
export const turnAxis = () => Number(touch.right) - Number(touch.left);
/** Shift held, or the run toggle on touch screens. */
export const running = () => held(codes.run) || touch.run;
export const isRunToggled = () => touch.run;

export function addLook(dx: number, dy: number, sensitivity: number) {
  look.yaw -= dx * sensitivity;
  look.pitch = Math.min(Math.max(look.pitch - dy * sensitivity, -walk.pitchLimit), walk.pitchLimit);
}

export const turn = (amount: number) => {
  look.yaw -= amount;
};

export function setLook(yaw: number, pitch: number) {
  look.yaw = yaw;
  look.pitch = pitch;
}

export const getYaw = () => look.yaw;
export const getPitch = () => look.pitch;
