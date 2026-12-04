"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Mesh, MeshBasicMaterial } from "three";
import { elapsed } from "../store";

type Props = { at: (t: number) => number; color: string };

export function Fader({ at, color }: Props) {
  const mesh = useRef<Mesh>(null);
  const material = useRef<MeshBasicMaterial>(null);

  useFrame((state) => {
    const m = mesh.current;
    if (!m || !material.current) return;
    const opacity = at(elapsed());
    material.current.opacity = opacity;
    m.visible = opacity > 0.001;
    m.position.copy(state.camera.position);
    m.quaternion.copy(state.camera.quaternion);
    m.translateZ(-0.2);
  });

  return (
    <mesh ref={mesh} renderOrder={1000} frustumCulled={false}>
      <planeGeometry args={[4, 4]} />
      <meshBasicMaterial ref={material} color={color} transparent opacity={0} depthTest={false} depthWrite={false} toneMapped={false} fog={false} />
    </mesh>
  );
}
