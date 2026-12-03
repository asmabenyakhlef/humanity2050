"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { MathUtils, type Material, type ShaderMaterial } from "three";
import { corridor, exhibit } from "@/config/museum";
import { beamParameters } from "../shaders";
import { Dust } from "./Dust";

type Props = {
  color: string;
  active: boolean;
  dustCount: number;
  reducedMotion: boolean;
  lamp: Material;
  fixture: Material;
};

const top = corridor.height - 0.05;
const bottom = exhibit.pedestal.height;
const beamHeight = top - bottom;
const { spot, beam } = exhibit;

export function Beam({ color, active, dustCount, reducedMotion, lamp, fixture }: Props) {
  const material = useRef<ShaderMaterial>(null);
  const args = useMemo(() => beamParameters(color, beam.opacity, beamHeight), [color]);

  useFrame((_, delta) => {
    const opacity = material.current?.uniforms.uOpacity;
    if (!opacity) return;
    const goal = beam.opacity * (active ? spot.active / spot.idle : 1);
    opacity.value = MathUtils.damp(opacity.value, goal, spot.damping, delta);
  });

  return (
    <>
      <mesh position={[0, top, 0]} material={fixture}>
        <cylinderGeometry args={[0.09, 0.11, 0.18, 20]} />
      </mesh>
      <mesh position={[0, top - 0.095, 0]} rotation={[Math.PI / 2, 0, 0]} material={lamp}>
        <circleGeometry args={[0.08, 20]} />
      </mesh>
      <mesh position={[0, bottom + beamHeight / 2, 0]}>
        <coneGeometry args={[beam.radius, beamHeight, 32, 1, true]} />
        <shaderMaterial ref={material} args={[args]} />
      </mesh>
      <group position={[0, bottom, 0]}>
        <Dust count={dustCount} height={beamHeight} color={color} reducedMotion={reducedMotion} />
      </group>
    </>
  );
}
