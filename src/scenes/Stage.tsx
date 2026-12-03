"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { TimelineScene } from "./Timeline/Scene";

/** The single persistent Canvas. Scenes swap inside it; see the humanity-3d skill. */
export function Stage() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <Canvas
        frameloop="demand"
        dpr={[1, 1.75]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        camera={{ fov: 40, near: 0.1, far: 200, position: [0, 1.2, 9] }}
      >
        <Suspense fallback={null}>
          <TimelineScene />
        </Suspense>
      </Canvas>
    </div>
  );
}
