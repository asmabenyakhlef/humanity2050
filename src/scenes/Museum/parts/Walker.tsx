"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { camera as view, corridor } from "@/config/museum";
import { doorSequence, walk } from "@/config/space";
import { doorZ, nearestStop, obstacles, pushOut, startZ, wallStart, yearAt, type Stop } from "@/lib/corridor";
import { forwardAxis, getPitch, getYaw, setLook, strafeAxis, turn, turnAxis } from "../input";
import { setIndex, setNear, setYear } from "../store";

type Props = { stops: Stop[]; enabled: boolean; onDoor: () => void };

const half = corridor.width / 2;

export function Walker({ stops, enabled, onDoor }: Props) {
  const boxes = useMemo(() => obstacles(stops), [stops]);
  const exhibits = useMemo(() => stops.flatMap((s) => (s.type === "exhibit" ? [{ slug: s.exhibit.slug, x: s.side * corridor.exhibitOffset, z: s.z }] : [])), [stops]);
  const limits = useMemo(() => ({ back: wallStart(stops) - walk.radius, front: doorZ(stops) - doorSequence.trigger }), [stops]);
  const position = useRef({ x: 0, z: startZ(stops) });

  useEffect(() => setLook(0, 0), []);

  useFrame((state, delta) => {
    const p = position.current;
    const dt = Math.min(delta, walk.maxDelta);
    if (enabled) {
      turn(turnAxis() * walk.touchTurn * dt);
      const yaw = getYaw();
      const f = forwardAxis();
      const s = strafeAxis();
      const step = (walk.speed * dt) / (Math.hypot(f, s) || 1);
      p.x += (-Math.sin(yaw) * f + Math.cos(yaw) * s) * step;
      p.z += (-Math.cos(yaw) * f - Math.sin(yaw) * s) * step;
      p.x = Math.min(Math.max(p.x, -half + walk.radius), half - walk.radius);
      p.z = Math.min(Math.max(p.z, limits.front), limits.back);
      for (const box of boxes) pushOut(p, walk.radius, box);
      if (p.z <= limits.front) onDoor();
      if (f !== 0 || s !== 0) state.performance.regress();

      const fx = -Math.sin(yaw);
      const fz = -Math.cos(yaw);
      let near: string | null = null;
      let best = walk.nearDistance;
      for (const item of exhibits) {
        const dx = item.x - p.x;
        const dz = item.z - p.z;
        const distance = Math.hypot(dx, dz);
        if (distance < best && (dx * fx + dz * fz) / distance > walk.facing) {
          best = distance;
          near = item.slug;
        }
      }
      setNear(near);
      setIndex(nearestStop(stops, p.z));
      setYear(Math.floor(yearAt(stops, p.z)));
    }
    state.camera.position.set(p.x, view.eyeHeight, p.z);
    state.camera.rotation.set(getPitch(), getYaw(), 0, "YXZ");
  });

  return null;
}
