"use client";

import { useEffect, useMemo } from "react";
import { BufferAttribute, BufferGeometry } from "three";
import { stars } from "@/config/museum";

const random = (seed: number) => {
  const x = Math.sin(seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

function createStars(count: number) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = random(i + 1) * Math.PI * 2;
    const phi = Math.acos(2 * random(i + 1001) - 1);
    const r = stars.radius + random(i + 2001) * stars.depth;
    positions.set([r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta)], i * 3);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  return geometry;
}

export function Starfield({ count, color, z }: { count: number; color: string; z: number }) {
  const geometry = useMemo(() => createStars(count), [count]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <points geometry={geometry} position={[0, 0, z]} frustumCulled={false}>
      <pointsMaterial color={color} size={stars.size} sizeAttenuation={false} transparent opacity={stars.opacity} fog={false} depthWrite={false} />
    </points>
  );
}
