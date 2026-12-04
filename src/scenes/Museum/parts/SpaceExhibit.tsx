"use client";

import { Billboard } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Suspense, useCallback, useRef } from "react";
import { AdditiveBlending, MathUtils, type Group, type MeshBasicMaterial } from "three";
import { exhibit as config } from "@/config/museum";
import { space } from "@/config/space";
import type { PathPoint } from "@/lib/space";
import { Artifact } from "../artifacts/Artifact";
import type { MuseumMaterials } from "../materials";
import type { MuseumPalette } from "../palette";
import { useCanvasTexture } from "../useCanvasTexture";

type Props = {
  point: PathPoint;
  index: number;
  active: boolean;
  hasModel: boolean;
  reducedMotion: boolean;
  palette: MuseumPalette;
  materials: MuseumMaterials;
};

const { platform, label } = space;
const idle = 0.25;

export function SpaceExhibit({ point, index, active, hasModel, reducedMotion, palette, materials }: Props) {
  const group = useRef<Group>(null);
  const ring = useRef<MeshBasicMaterial>(null);
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      ctx.fillStyle = palette.future;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `200 150px ${palette.fonts.display}`;
      ctx.fillText(point.exhibit.label, w / 2, h / 2);
    },
    [point.exhibit.label, palette],
  );
  const texture = useCanvasTexture(512, Math.round(512 * (label.height / label.width)), draw);

  useFrame((state, delta) => {
    if (ring.current) ring.current.opacity = MathUtils.damp(ring.current.opacity, active ? 1 : idle, config.spot.damping, delta);
    if (group.current && !reducedMotion) {
      group.current.position.y = point.y + Math.sin(state.clock.elapsedTime * platform.bobSpeed + index) * platform.bob;
    }
  });

  return (
    <group ref={group} position={[point.x, point.y, point.z]}>
      <mesh position={[0, -platform.drop, 0]} material={materials.fixture}>
        <cylinderGeometry args={[platform.radius, platform.radius * 0.8, platform.height, 48]} />
      </mesh>
      <mesh position={[0, -platform.drop + platform.height / 2 + 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[platform.ring * 0.82, platform.ring, 64]} />
        <meshBasicMaterial ref={ring} color={palette.future} transparent opacity={idle} blending={AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>
      <Suspense fallback={null}>
        <Artifact kind={point.exhibit.artifact} hologram hasModel={hasModel} materials={materials} holoColor={palette.future} reducedMotion={reducedMotion} />
      </Suspense>
      <Billboard position={[0, label.y, 0]}>
        <mesh>
          <planeGeometry args={[label.width, label.height]} />
          <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
        </mesh>
      </Billboard>
    </group>
  );
}
