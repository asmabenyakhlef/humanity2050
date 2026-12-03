"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect } from "react";
import { MathUtils } from "three";

const BASE = { x: 0, y: 0.6, z: 9 };

/**
 * Slow drift + pointer parallax. With frameloop="demand", frames are requested only while
 * `animate` is true (hero on screen, tab visible); otherwise the scene renders nothing.
 */
export function CameraRig({ animate }: { animate: boolean }) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    if (animate) invalidate();
  }, [animate, invalidate]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const step = Math.min(delta, 0.1); // avoid a jump after a pause
    const targetX = BASE.x + Math.sin(t * 0.11) * 0.22 + state.pointer.x * 0.4;
    const targetY = BASE.y + Math.cos(t * 0.08) * 0.1 + state.pointer.y * 0.2;
    state.camera.position.x = MathUtils.damp(state.camera.position.x, targetX, 2.2, step);
    state.camera.position.y = MathUtils.damp(state.camera.position.y, targetY, 2.2, step);
    state.camera.position.z = BASE.z;
    state.camera.lookAt(0, 0, 0);
    if (animate) state.invalidate();
  });

  return null;
}
