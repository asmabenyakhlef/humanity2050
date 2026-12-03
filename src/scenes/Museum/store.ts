"use client";

import { useSyncExternalStore } from "react";

export type MuseumState = { index: number; arrived: boolean; open: boolean };

const initial: MuseumState = { index: 0, arrived: false, open: false };
let state = initial;
const listeners = new Set<() => void>();

function update(next: MuseumState) {
  if (next.index === state.index && next.arrived === state.arrived && next.open === state.open) return;
  state = next;
  listeners.forEach((listener) => listener());
}

export const goTo = (index: number) => update({ index, arrived: index === state.index && state.arrived, open: false });
export const setArrived = (arrived: boolean) => update({ ...state, arrived });
export const setOpen = (open: boolean) => update({ ...state, open: open && state.arrived });
export const resetMuseum = () => update(initial);
export const getMuseumState = () => state;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useMuseum(): MuseumState {
  return useSyncExternalStore(subscribe, () => state, () => initial);
}
