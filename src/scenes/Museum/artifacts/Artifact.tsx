"use client";

import { Center, Resize, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { AdditiveBlending, Color, Mesh, MeshBasicMaterial, type Group } from "three";
import type { ArtifactKind } from "@/config/artifacts";
import { exhibit, modelsPath } from "@/config/museum";
import type { MuseumMaterials } from "../materials";
import { artifactGeometry } from "./geometries";

type Props = {
  kind: ArtifactKind;
  hologram: boolean;
  hasModel: boolean;
  materials: MuseumMaterials;
  holoColor: string;
  reducedMotion: boolean;
};

const { hologram: holo } = exhibit;
const additive = { transparent: true, blending: AdditiveBlending, depthWrite: false, toneMapped: false } as const;

function GltfArtifact({ kind, holoColor }: { kind: ArtifactKind; holoColor: string | null }) {
  const { scene } = useGLTF(`${modelsPath}/${kind}.glb`);
  const model = useMemo(() => {
    const clone = scene.clone(true);
    if (holoColor) {
      const wire = new MeshBasicMaterial({ ...additive, color: new Color(holoColor).multiplyScalar(holo.glow), wireframe: true, opacity: holo.wireOpacity });
      clone.traverse((child) => {
        if (child instanceof Mesh) child.material = wire;
      });
    }
    return clone;
  }, [scene, holoColor]);
  return (
    <Resize scale={0.6}>
      <Center>
        <primitive object={model} />
      </Center>
    </Resize>
  );
}

export function Artifact({ kind, hologram, hasModel, materials, holoColor, reducedMotion }: Props) {
  const group = useRef<Group>(null);
  const wire = useRef<MeshBasicMaterial>(null);
  const accentWire = useRef<MeshBasicMaterial>(null);
  const bright = useMemo(() => new Color(holoColor).multiplyScalar(holo.glow), [holoColor]);
  const geometry = artifactGeometry(kind);

  useFrame((state, delta) => {
    if (!hologram || reducedMotion || !group.current) return;
    group.current.rotation.y += delta * exhibit.spinSpeed;
    const t = state.clock.elapsedTime * holo.flickerSpeed;
    const dip = Math.max(0, Math.sin(t) * Math.sin(t * 0.37 + 1.3) * Math.sin(t * 0.11));
    const opacity = holo.wireOpacity * (1 - holo.flickerDepth * dip);
    if (wire.current) wire.current.opacity = opacity;
    if (accentWire.current) accentWire.current.opacity = opacity;
  });

  return (
    <group ref={group} scale={exhibit.objectScale}>
      {hasModel ? (
        <GltfArtifact kind={kind} holoColor={hologram ? holoColor : null} />
      ) : hologram ? (
        <>
          <mesh geometry={geometry.body}>
            <meshBasicMaterial ref={wire} {...additive} color={bright} wireframe opacity={holo.wireOpacity} />
          </mesh>
          <mesh geometry={geometry.body}>
            <meshBasicMaterial {...additive} color={holoColor} opacity={holo.fillOpacity} />
          </mesh>
          <mesh geometry={geometry.accent}>
            <meshBasicMaterial ref={accentWire} {...additive} color={bright} wireframe opacity={holo.wireOpacity} />
          </mesh>
        </>
      ) : (
        <>
          <mesh geometry={geometry.body} material={materials.artifact} />
          <mesh geometry={geometry.accent} material={materials.artifactAccent} />
        </>
      )}
    </group>
  );
}
