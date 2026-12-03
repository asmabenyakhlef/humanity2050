"use client";

import { Line } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";
import type { TimelineNode } from "@/server/queries/events";
import { geometries, type Palette } from "../palette";
import { LabelAnchor } from "./LabelAnchor";

type Props = {
  node: TimelineNode;
  x: number;
  stem: number;
  palette: Palette;
  active: boolean;
  onHover: (slug: string | null) => void;
  onSelect: (slug: string) => void;
};

const setCursor = (value: string) => {
  document.body.style.cursor = value;
};

/** One record: stem + holographic node (solid amber octahedron / cyan wireframe icosahedron). */
export function EventNode({ node, x, stem, palette, active, onHover, onSelect }: Props) {
  const historical = node.kind === "historical";
  const color = historical ? palette.history : palette.future;

  const over = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    onHover(node.slug);
    setCursor("pointer");
  };
  const out = () => {
    onHover(null);
    setCursor("");
  };

  return (
    <group position={[x, 0, 0]}>
      <Line
        points={[[0, 0, 0], [0, stem, 0]]}
        color={color}
        lineWidth={active ? 1.4 : 0.8}
        transparent
        opacity={active ? 0.95 : 0.45}
        dashed={!historical}
        dashSize={0.04}
        gapSize={0.03}
      />
      <mesh
        position={[0, stem, 0]}
        scale={active ? 1.7 : 1}
        rotation={[0, x, 0]}
        geometry={historical ? geometries.history : geometries.future}
        material={historical ? palette.materials.history : palette.materials.future}
      />
      {active && (
        <>
          <mesh rotation={[-Math.PI / 2, 0, 0]} geometry={geometries.ring} material={palette.materials.ring} />
          {/* Pins the DOM card (Labels.tsx) driven by the active-node store. */}
          <LabelAnchor id="active" position={[0, stem + 0.32, 0]} />
        </>
      )}
      {/* Invisible, larger hit target: easier to point at than the small node. */}
      <mesh
        position={[0, stem, 0]}
        geometry={geometries.hit}
        material={palette.materials.hit}
        onPointerOver={over}
        onPointerOut={out}
        onClick={(event) => {
          event.stopPropagation();
          setCursor("");
          onSelect(node.slug);
        }}
      />
    </group>
  );
}
