"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import type { TimelineMarker } from "@/server/queries/events";
import { TimelineScene } from "./Timeline/Scene";

type StageProps = { markers: TimelineMarker[]; visible: boolean };

/** The single persistent Canvas, sized to the home hero. Scenes swap inside it; see the humanity-3d skill. */
export function Stage({ markers, visible }: StageProps) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-svh ${visible ? "" : "hidden"}`}>
      <Canvas
        frameloop="demand"
        dpr={[1, 1.75]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        camera={{ fov: 40, near: 0.1, far: 200, position: [0, 0.6, 9] }}
      >
        <Suspense fallback={null}>
          <TimelineScene markers={markers} />
        </Suspense>
      </Canvas>
    </div>
  );
}
