"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Vector3, type Group } from "three";
import { getLabel } from "../../labelLayer";

type Point = [number, number, number];

const projected = new Vector3(); // reused: no per-frame allocation

/**
 * Invisible point in the scene that pins the DOM label with the same id to its screen position.
 * Runs on rendered frames only (frameloop="demand"), so labels follow the camera without extra work.
 */
export function LabelAnchor({ id, position }: { id: string; position: Point }) {
  const ref = useRef<Group>(null);

  useFrame(({ camera, size }) => {
    const el = getLabel(id);
    const anchor = ref.current;
    if (!el || !anchor) return;
    anchor.getWorldPosition(projected).project(camera);
    const x = ((projected.x + 1) / 2) * size.width;
    const y = ((1 - projected.y) / 2) * size.height;
    el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    el.style.visibility = projected.z < 1 ? "visible" : "hidden";
  });

  return <group ref={ref} position={position} />;
}
