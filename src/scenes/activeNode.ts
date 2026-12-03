"use client";

import { useSyncExternalStore } from "react";

/**
 * The timeline node currently hovered (3D) or focused (HTML rail). Module-level store so the
 * persistent Stage (root layout) and the hero's HTML links (page) share it without a provider.
 */
let active: string | null = null;
const listeners = new Set<() => void>();

export function setActiveNode(slug: string | null) {
  if (slug === active) return;
  active = slug;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useActiveNode(): string | null {
  return useSyncExternalStore(subscribe, () => active, () => null);
}
