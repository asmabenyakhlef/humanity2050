"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { BufferAttribute, BufferGeometry, type ShaderMaterial } from "three";
import { dust } from "@/config/museum";
import { dustParameters } from "../shaders";

type Props = { count: number; height: number; color: string; reducedMotion: boolean };

const random = (seed: number) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

function createDustGeometry(count: number, height: number) {
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const angle = random(i + 1) * Math.PI * 2;
    const radius = Math.sqrt(random(i + 101)) * dust.radius;
    positions.set([Math.cos(angle) * radius, random(i + 201) * height, Math.sin(angle) * radius], i * 3);
    seeds[i] = random(i + 301);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setAttribute("aSeed", new BufferAttribute(seeds, 1));
  return geometry;
}

export function Dust({ count, height, color, reducedMotion }: Props) {
  const pixelRatio = useThree((state) => state.viewport.dpr);
  const geometry = useMemo(() => createDustGeometry(count, height), [count, height]);
  const material = useRef<ShaderMaterial>(null);
  const materialArgs = useMemo(
    () => dustParameters({ color, height, pixelRatio, opacity: dust.opacity, size: dust.size, rise: dust.rise, sway: dust.sway }),
    [color, height, pixelRatio],
  );
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state) => {
    const time = material.current?.uniforms.uTime;
    if (time && !reducedMotion) time.value = state.clock.elapsedTime;
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial ref={material} args={[materialArgs]} />
    </points>
  );
}
