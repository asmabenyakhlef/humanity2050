"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { MathUtils, PerspectiveCamera, Vector3 } from "three";
import { camera as config } from "@/config/museum";
import { startView, type Stop } from "@/lib/corridor";
import { setArrived, useMuseum } from "../store";

const still = { x: 0, y: 0 };
const fovFor = (aspect: number) => {
  if (aspect >= config.portraitAspect) return config.fov;
  const half = Math.tan(MathUtils.degToRad(config.fov / 2)) * (config.portraitAspect / aspect);
  return Math.min(config.maxFov, MathUtils.radToDeg(Math.atan(half) * 2));
};
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export function CameraRig({ stops, reducedMotion }: { stops: Stop[]; reducedMotion: boolean }) {
  const { index, open } = useMuseum();
  const views = useMemo(
    () => stops.map((s) => ({ position: new Vector3(...s.view.position), target: new Vector3(...s.view.target) })),
    [stops],
  );
  const tween = useRef({
    index: -1,
    progress: 0,
    fromPosition: new Vector3(...startView(stops)),
    fromTarget: new Vector3(),
    position: new Vector3(...startView(stops)),
    target: new Vector3(),
    look: { x: 0, y: 0 },
  });

  useFrame((state, delta) => {
    const t = tween.current;
    const view = views[index];
    if (!view) return;
    if (t.index !== index) {
      if (t.index === -1) t.target.copy(view.target);
      t.fromPosition.copy(t.position);
      t.fromTarget.copy(t.target);
      t.index = index;
      t.progress = 0;
    }
    const wasMoving = t.progress < 1;
    t.progress = reducedMotion ? 1 : Math.min(1, t.progress + delta / config.glideSeconds);
    const k = ease(t.progress);
    t.position.lerpVectors(t.fromPosition, view.position, k);
    t.target.lerpVectors(t.fromTarget, view.target, k);
    if (wasMoving && t.progress === 1) setArrived(true);
    if (wasMoving) state.performance.regress();

    const cam = state.camera;
    if (cam instanceof PerspectiveCamera) {
      const fov = fovFor(state.size.width / state.size.height);
      if (cam.fov !== fov) {
        cam.fov = fov;
        cam.updateProjectionMatrix();
      }
    }
    cam.position.copy(t.position);
    if (!reducedMotion) cam.position.y += Math.sin(state.clock.elapsedTime * config.breatheSpeed) * config.breatheAmplitude;
    cam.lookAt(t.target);
    const pointer = reducedMotion || open ? still : state.pointer;
    t.look.x = MathUtils.damp(t.look.x, pointer.x, config.parallaxDamping, delta);
    t.look.y = MathUtils.damp(t.look.y, pointer.y, config.parallaxDamping, delta);
    cam.rotateY(-t.look.x * config.parallaxYaw);
    cam.rotateX(t.look.y * config.parallaxPitch);
  });

  return null;
}
