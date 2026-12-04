"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { BoxGeometry, EdgesGeometry, MathUtils, type LineBasicMaterial, type Material } from "three";
import { exhibit } from "@/config/museum";

const { pedestal, glassCase } = exhibit;
const caseEdges = new EdgesGeometry(new BoxGeometry(glassCase.width, glassCase.height, glassCase.depth));
const idle = 0.12;

function useGlow(active: boolean) {
  const material = useRef<LineBasicMaterial>(null);
  useFrame((_, delta) => {
    if (material.current) material.current.opacity = MathUtils.damp(material.current.opacity, active ? 1 : idle, exhibit.spot.damping, delta);
  });
  return material;
}

type Props = { active: boolean; color: string; glass: Material; pedestalMaterial: Material };

export function GlassCase({ active, color, glass, pedestalMaterial }: Props) {
  const glow = useGlow(active);
  return (
    <>
      <mesh position={[0, pedestal.height / 2, 0]} material={pedestalMaterial}>
        <boxGeometry args={[pedestal.width, pedestal.height, pedestal.depth]} />
      </mesh>
      <group position={[0, pedestal.height + glassCase.height / 2, 0]}>
        <mesh material={glass}>
          <boxGeometry args={[glassCase.width, glassCase.height, glassCase.depth]} />
        </mesh>
        <lineSegments geometry={caseEdges}>
          <lineBasicMaterial ref={glow} color={color} transparent opacity={idle} toneMapped={false} />
        </lineSegments>
      </group>
    </>
  );
}
