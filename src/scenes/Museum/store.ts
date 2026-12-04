"use client";

import { useSyncExternalStore } from "react";

export type Phase = "start" | "intro" | "corridor" | "door" | "space" | "ending";

export type MuseumState = { phase: Phase; startedAt: number; index: number; near: string | null; year: number; open: string | null };

const initial: MuseumState = { phase: "start", startedAt: 0, index: 0, near: null, year: 0, open: null };
let state = initial;
let lit = true;
const listeners = new Set<() => void>();

function update(patch: Partial<MuseumState>) {
  const next = { ...state, ...patch };
  if ((Object.keys(patch) as (keyof MuseumState)[]).every((key) => next[key] === state[key])) return;
  state = next;
  listeners.forEach((listener) => listener());
}

export function setPhase(phase: Phase) {
  lit = true;
  update({ phase, startedAt: performance.now(), near: null, open: null });
}

export const elapsed = () => (performance.now() - state.startedAt) / 1000;
export const isLit = () => lit;
export const setLit = (value: boolean) => {
  lit = value;
};
export const setIndex = (index: number) => update({ index });
export const setNear = (near: string | null) => update({ near });
export const setYear = (year: number) => update({ year });
export const setOpen = (open: string | null) => update({ open });
export const resetMuseum = () => update(initial);
export const getMuseumState = () => state;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useMuseum(): MuseumState {
  return useSyncExternalStore(subscribe, () => state, () => initial);
}
