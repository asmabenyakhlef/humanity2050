"use client";

import { useCursor } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";
import { Suspense, useState } from "react";
import { corridor, dust, exhibit } from "@/config/museum";
import type { MuseumExhibit, Side } from "@/lib/corridor";
import { Artifact } from "../artifacts/Artifact";
import type { MuseumMaterials } from "../materials";
import type { MuseumPalette } from "../palette";
import type { Tier } from "../quality";
import { Panel } from "./Panel";
import { GlassCase, Projector } from "./Showcase";
import { Spotlight } from "./Spotlight";

type Props = {
  data: MuseumExhibit;
  side: Side;
  z: number;
  active: boolean;
  kindLabel: string;
  hasModel: boolean;
  tier: Tier;
  reducedMotion: boolean;
  palette: MuseumPalette;
  materials: MuseumMaterials;
  onSelect: () => void;
};

export function Exhibit({ data, side, z, active, kindLabel, hasModel, tier, reducedMotion, palette, materials, onSelect }: Props) {
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);
  const future = data.kind === "speculative";
  const accent = future ? palette.future : palette.past;
  const select = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    onSelect();
  };

  return (
    <group position={[side * corridor.exhibitOffset, 0, z]}>
      {future ? (
        <Projector active={active} color={accent} pedestalMaterial={materials.pedestal} />
      ) : (
        <GlassCase active={active} color={accent} glass={materials.glass} pedestalMaterial={materials.pedestal} />
      )}
      <group position={[0, exhibit.objectHeight, 0]} rotation={[0, future ? 0 : -side * 0.5, 0]}>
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
      <Spotlight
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
