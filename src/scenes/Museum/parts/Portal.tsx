"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { Color, type Group, type ShaderMaterial } from "three";
import { space } from "@/config/space";
import type { Point } from "@/lib/space";
import type { MuseumPalette } from "../palette";
import { setUniform } from "../shaders";
import { portalParameters } from "../spaceShaders";

const { portal } = space;

export function Portal({ at, palette, reducedMotion }: { at: Point; palette: MuseumPalette; reducedMotion: boolean }) {
  const ringGroup = useRef<Group>(null);
  const swirl = useRef<ShaderMaterial>(null);
  const glow = useMemo(() => new Color(palette.present).multiplyScalar(portal.glow), [palette.present]);
  const args = useMemo(() => portalParameters(palette.future, portal.glow * 0.6), [palette.future]);

  useFrame((state) => {
    if (reducedMotion) return;
    if (ringGroup.current) ringGroup.current.rotation.z = state.clock.elapsedTime * portal.spin;
    setUniform(swirl.current, "uTime", state.clock.elapsedTime);
  });

  return (
    <group position={[at.x, at.y, at.z]}>
      <group ref={ringGroup}>
        <mesh>
          <torusGeometry args={[portal.radius, portal.tube, 16, 128]} />
          <meshBasicMaterial color={glow} toneMapped={false} />
        </mesh>
      </group>
      <mesh>
        <circleGeometry args={[portal.radius, 64]} />
        <shaderMaterial ref={swirl} args={[args]} />
      </mesh>
      <pointLight color={palette.future} intensity={portal.glow * 4} distance={portal.radius * 8} />
    </group>
  );
}
