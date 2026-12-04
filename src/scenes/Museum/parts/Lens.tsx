"use client";

import { useFrame } from "@react-three/fiber";
import { MathUtils, PerspectiveCamera } from "three";
import { camera as config } from "@/config/museum";
import { stage } from "../stage";

const fovFor = (aspect: number) => {
  if (aspect >= config.portraitAspect) return config.fov;
  const half = Math.tan(MathUtils.degToRad(config.fov / 2)) * (config.portraitAspect / aspect);
  return Math.min(config.maxFov, MathUtils.radToDeg(Math.atan(half) * 2));
};

export function Lens({ far }: { far: number }) {
  useFrame((state) => {
    const cam = state.camera;
    if (!(cam instanceof PerspectiveCamera)) return;
    const fov = fovFor(state.size.width / state.size.height) + stage.fov;
    if (cam.fov === fov && cam.far === far) return;
    cam.fov = fov;
    cam.far = far;
    cam.updateProjectionMatrix();
  });
  return null;
}
