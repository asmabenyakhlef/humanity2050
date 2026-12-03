"use client";

import { quality } from "@/config/museum";

export type Tier = "high" | "low";

export function detectTier(): Tier {
  const cores = navigator.hardwareConcurrency || quality.lowCores + 1;
  const memory = "deviceMemory" in navigator && typeof navigator.deviceMemory === "number" ? navigator.deviceMemory : undefined;
  const small = window.matchMedia(`(max-width: ${quality.smallScreen}px)`).matches;
  const weak = cores <= quality.lowCores || (memory !== undefined && memory <= quality.lowMemory);
  return weak || small ? "low" : "high";
}
