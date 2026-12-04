"use client";

import { useEffect } from "react";
import { hud } from "@/config/museum";
import { drainMemory, useMemory } from "./memory";

export function MemoryBar({ label }: { label: string }) {
  const value = useMemory();
  const percent = Math.round(value * 100);

  useEffect(() => {
    const id = setInterval(() => drainMemory(hud.clockTick / 1000), hud.clockTick);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className="flex items-center gap-4 font-mono text-label uppercase text-fg-2"
    >
      <span className="shrink-0">{label}</span>
      <span className="relative h-px flex-1 bg-line">
        <span
          className="absolute inset-0 origin-left bg-fg-1 transition-transform duration-1000 ease-linear"
          style={{ transform: `scaleX(${value})` }}
        />
      </span>
      <span className="w-10 text-right tabular-nums">{percent}%</span>
    </div>
  );
}
