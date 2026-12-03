"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { MathUtils, Object3D, type Material, type ShaderMaterial, type SpotLight } from "three";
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
const { spot } = exhibit;

export function Spotlight({ color, active, dustCount, reducedMotion, lamp, fixture }: Props) {
  const light = useRef<SpotLight>(null);
  const target = useMemo(() => new Object3D(), []);
  const beam = useRef<ShaderMaterial>(null);
  const beamArgs = useMemo(() => beamParameters(color, exhibit.beam.opacity, beamHeight), [color]);

  useFrame((_, delta) => {
    if (!light.current) return;
    const goal = active ? spot.active : spot.idle;
    light.current.intensity = MathUtils.damp(light.current.intensity, goal, spot.damping, delta);
    const opacity = beam.current?.uniforms.uOpacity;
    if (opacity) opacity.value = exhibit.beam.opacity * (light.current.intensity / spot.idle);
  });

  return (
    <>
      <primitive object={target} position={[0, exhibit.objectHeight, 0]} />
      <spotLight
        ref={light}
        position={[0, top - 0.1, 0]}
        target={target}
        color={color}
        angle={spot.angle}
        penumbra={spot.penumbra}
        distance={spot.distance}
        decay={spot.decay}
        intensity={spot.idle}
      />
      <mesh position={[0, top, 0]} material={fixture}>
        <cylinderGeometry args={[0.09, 0.11, 0.18, 20]} />
      </mesh>
      <mesh position={[0, top - 0.095, 0]} rotation={[Math.PI / 2, 0, 0]} material={lamp}>
        <circleGeometry args={[0.08, 20]} />
      </mesh>
      <mesh position={[0, bottom + beamHeight / 2, 0]}>
        <coneGeometry args={[exhibit.beam.radius, beamHeight, 32, 1, true]} />
        <shaderMaterial ref={beam} args={[beamArgs]} />
      </mesh>
      <group position={[0, bottom, 0]}>
        <Dust count={dustCount} height={beamHeight} color={color} reducedMotion={reducedMotion} />
      </group>
    </>
  );
}
