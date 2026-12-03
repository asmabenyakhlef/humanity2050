"use client";

import { useSyncExternalStore } from "react";
import { detectWebGL } from "@/lib/webgl";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

let webglSupport: boolean | undefined;

function subscribe(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getSnapshot() {
  webglSupport ??= detectWebGL();
  return webglSupport && !window.matchMedia(REDUCED_MOTION).matches;
}

/** Server render and unsupported browsers get `false`, so the DOM fallback is always the baseline. */
export function useCanRender3D(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
