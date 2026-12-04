"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { BufferAttribute, BufferGeometry, type Points } from "three";
import { stars } from "@/config/museum";

const random = (seed: number) => {
  const x = Math.sin(seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

function createStars(count: number, radius: number, depth: number) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = random(i + 1) * Math.PI * 2;
    const phi = Math.acos(2 * random(i + 1001) - 1);
    const r = radius + random(i + 2001) * depth;
    positions.set([r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta)], i * 3);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  return geometry;
}

type Props = { count: number; color: string; radius?: number; depth?: number };

export function Starfield({ count, color, radius = stars.radius, depth = stars.depth }: Props) {
  const points = useRef<Points>(null);
  const geometry = useMemo(() => createStars(count, radius, depth), [count, radius, depth]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useFrame((state) => points.current?.position.copy(state.camera.position));
  return (
    <points ref={points} geometry={geometry} frustumCulled={false}>
      <pointsMaterial color={color} size={stars.size} sizeAttenuation={false} transparent opacity={stars.opacity} fog={false} depthWrite={false} />
    </points>
  );
}
