"use client";

import { PresentationControls, useCursor } from "@react-three/drei";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Suspense, useMemo, useRef, useState, type ReactNode } from "react";
import { MathUtils, Vector3, type Group } from "three";
import { corridor, dust, exhibit } from "@/config/museum";
import { openOffset, type MuseumExhibit, type Side, type View } from "@/lib/corridor";
import { Artifact } from "../artifacts/Artifact";
import type { MuseumMaterials } from "../materials";
import type { MuseumPalette } from "../palette";
import type { Tier } from "../quality";
import { Panel } from "./Panel";
import { GlassCase, Projector } from "./Showcase";
import { Beam } from "./Beam";

type Props = {
  data: MuseumExhibit;
  side: Side;
  z: number;
  view: View;
  active: boolean;
  opened: boolean;
  kindLabel: string;
  hasModel: boolean;
  tier: Tier;
  reducedMotion: boolean;
  palette: MuseumPalette;
  materials: MuseumMaterials;
  onSelect: () => void;
};

const { open, drag } = exhibit;

function Carrier({ opened, rest, forward, reducedMotion, children }: { opened: boolean; rest: Vector3; forward: Vector3; reducedMotion: boolean; children: ReactNode }) {
  const carrier = useRef<Group>(null);
  useFrame((_, delta) => {
    const group = carrier.current;
    if (!group) return;
    const k = reducedMotion ? 1 : 1 - Math.exp(-open.damping * delta);
    group.position.lerp(opened ? forward : rest, k);
    const scale = opened ? open.scale : 1;
    group.scale.setScalar(reducedMotion ? scale : MathUtils.damp(group.scale.x, scale, open.damping, delta));
  });
  return (
    <group ref={carrier} position={rest}>
      {opened ? (
        <PresentationControls global cursor speed={drag.speed} polar={[-drag.polar, drag.polar]} azimuth={[-Infinity, Infinity]}>
          {children}
        </PresentationControls>
      ) : (
        children
      )}
    </group>
  );
}

export function Exhibit({ data, side, z, view, active, opened, kindLabel, hasModel, tier, reducedMotion, palette, materials, onSelect }: Props) {
  const [hovered, setHovered] = useState(false);
  useCursor(hovered && !opened);
  const x = side * corridor.exhibitOffset;
  const rest = useMemo(() => new Vector3(0, exhibit.objectHeight, 0), []);
  const forward = useMemo(() => new Vector3(...openOffset(view, [x, 0, z])), [view, x, z]);
  const future = data.kind === "speculative";
  const accent = future ? palette.future : palette.past;
  const select = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    onSelect();
  };

  return (
    <group position={[x, 0, z]}>
      {future ? (
        <Projector active={active} color={accent} pedestalMaterial={materials.pedestal} />
      ) : (
        <GlassCase active={active} color={accent} glass={materials.glass} pedestalMaterial={materials.pedestal} />
      )}
      <Carrier opened={opened} rest={rest} forward={forward} reducedMotion={reducedMotion}>
        <group rotation={[0, future ? 0 : -side * 0.5, 0]}>
          <Suspense fallback={null}>
            <Artifact
              kind={data.artifact}
              hologram={future}
              hasModel={hasModel}
              materials={materials}
              holoColor={palette.future}
              reducedMotion={reducedMotion}
            />
          </Suspense>
        </group>
      </Carrier>
      <Beam
        color={future ? palette.future : palette.spot}
        active={active}
        dustCount={dust[tier]}
        reducedMotion={reducedMotion}
        lamp={future ? materials.lampFuture : materials.lampPast}
        fixture={materials.fixture}
      />
      <group
        position={[side * (corridor.width / 2 - corridor.exhibitOffset - 0.03), exhibit.panel.y, 0]}
        rotation={[0, -side * (Math.PI / 2), 0]}
      >
        <Panel
          year={data.label}
          title={data.title}
          kindLabel={kindLabel}
          speculative={future}
          accent={accent}
          palette={palette}
          frame={materials.frame}
        />
      </group>
      <mesh
        position={[0, exhibit.objectHeight / 2 + 0.3, 0]}
        material={materials.hit}
        onClick={select}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[1.2, exhibit.objectHeight + 0.8, 1.2]} />
      </mesh>
    </group>
  );
}
