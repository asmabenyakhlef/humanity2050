"use client";

import { useSyncExternalStore } from "react";
import { memory } from "@/config/museum";

let value = memory.initial;
const visited = new Set<string>();
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

export function drainMemory(seconds: number) {
  value = Math.max(memory.min, value - memory.drainPerSecond * seconds);
  emit();
}

export function rememberExhibit(slug: string) {
  if (visited.has(slug)) return;
  visited.add(slug);
  value = Math.min(1, value + memory.refill);
  emit();
}

export function resetMemory() {
  value = memory.initial;
  visited.clear();
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useMemory(): number {
  return useSyncExternalStore(subscribe, () => value, () => memory.initial);
}
