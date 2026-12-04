"use client";

import { useSyncExternalStore } from "react";
import { resetStage } from "./stage";

/** The visit, in order: welcome → walk in → museum → exit → street → taken by the ship → the AI speaks → space → back to 2026. */
export type Phase = "start" | "intro" | "corridor" | "exit" | "street" | "abduction" | "contact" | "space" | "ending";

export type MuseumState = {
  phase: Phase;
  startedAt: number;
  index: number;
  near: string | null;
  atDoor: boolean;
  year: number;
  open: string | null;
  holo: string | null;
};

const initial: MuseumState = { phase: "start", startedAt: 0, index: 0, near: null, atDoor: false, year: 0, open: null, holo: null };
let state = initial;
const listeners = new Set<() => void>();

function update(patch: Partial<MuseumState>) {
  const next = { ...state, ...patch };
  if ((Object.keys(patch) as (keyof MuseumState)[]).every((key) => next[key] === state[key])) return;
  state = next;
  listeners.forEach((listener) => listener());
}

export function setPhase(phase: Phase) {
  update({ phase, startedAt: performance.now(), near: null, atDoor: false, open: null, holo: null });
}

export const elapsed = () => (performance.now() - state.startedAt) / 1000;
export const setIndex = (index: number) => update({ index });
export const setNear = (near: string | null) => update({ near });
export const setAtDoor = (atDoor: boolean) => update({ atDoor });
export const setYear = (year: number) => update({ year });
export const setOpen = (open: string | null) => update({ open });
export const setHolo = (holo: string | null) => update({ holo, open: null });
export function resetMuseum() {
  resetStage();
  update(initial);
}
export const getMuseumState = () => state;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useMuseum(): MuseumState {
  return useSyncExternalStore(subscribe, () => state, () => initial);
}
