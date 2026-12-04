"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { BufferAttribute, BufferGeometry, type Group, type ShaderMaterial } from "three";
import { warp } from "@/config/space";
import { setUniform, warpParameters } from "../shaders";
import { elapsed } from "../store";

const random = (seed: number) => {
  const x = Math.sin(seed * 91.345) * 47453.5453;
  return x - Math.floor(x);
};

function createStreaks(count: number) {
  const positions = new Float32Array(count * 6);
  const ends = new Float32Array(count * 2);
  const seeds = new Float32Array(count * 2);
  for (let i = 0; i < count; i++) {
    const angle = random(i + 1) * Math.PI * 2;
    const radius = warp.inner + Math.sqrt(random(i + 501)) * (warp.radius - warp.inner);
    const z = random(i + 901) * warp.depth;
    const point = [Math.cos(angle) * radius, Math.sin(angle) * radius, z];
    positions.set([...point, ...point], i * 6);
    ends.set([0, 1], i * 2);
    seeds.set([random(i + 1301), random(i + 1301)], i * 2);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setAttribute("aEnd", new BufferAttribute(ends, 1));
  geometry.setAttribute("aSeed", new BufferAttribute(seeds, 1));
  return geometry;
}

type Props = { at: (t: number) => number; color: string; layer?: number };

export function Warp({ at, color, layer = 900 }: Props) {
  const group = useRef<Group>(null);
  const material = useRef<ShaderMaterial>(null);
  const geometry = useMemo(() => createStreaks(warp.count), []);
  const args = useMemo(() => warpParameters(color, warp.glow, warp.speed, warp.depth), [color]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const t = elapsed();
    const amount = at(t);
    g.visible = amount > 0.001;
    g.position.copy(state.camera.position);
    g.quaternion.copy(state.camera.quaternion);
    setUniform(material.current, "uTime", t);
    setUniform(material.current, "uStretch", amount * warp.length);
    setUniform(material.current, "uIntensity", Math.min(1, amount * 2));
  });

  return (
    <group ref={group}>
      <lineSegments geometry={geometry} frustumCulled={false} renderOrder={layer}>
        <shaderMaterial ref={material} args={[args]} />
      </lineSegments>
    </group>
  );
}
