"use client";

import { useSyncExternalStore } from "react";
import { detectWebGL } from "@/lib/webgl";

// 3D only where it has room and is welcome: ≥ 1024px (lg), motion allowed, WebGL available.
const QUERIES = ["(prefers-reduced-motion: reduce)", "(min-width: 64rem)"] as const;

let webglSupport: boolean | undefined;

function subscribe(onChange: () => void) {
  const lists = QUERIES.map((q) => window.matchMedia(q));
  lists.forEach((list) => list.addEventListener("change", onChange));
  return () => lists.forEach((list) => list.removeEventListener("change", onChange));
}

function getSnapshot() {
  webglSupport ??= detectWebGL();
  const [reducedMotion, wide] = QUERIES.map((q) => window.matchMedia(q).matches);
  return webglSupport && !reducedMotion && Boolean(wide);
}

/** Server render, small screens and unsupported browsers get `false`: the DOM page is always the baseline. */
export function useCanRender3D(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
