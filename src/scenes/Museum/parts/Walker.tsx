"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { MathUtils } from "three";
import { camera as view, corridor, door } from "@/config/museum";
import { doorSequence, walk } from "@/config/space";
import { doorZ, nearestStop, startZ, yearAt, type Stop } from "@/lib/corridor";
import { boundsOf, confine, obstacles } from "@/lib/rooms";
import { forwardAxis, getPitch, getYaw, running, setLook, strafeAxis, turn, turnAxis } from "../input";
import { stage } from "../stage";
import { setAtDoor, setIndex, setNear, setYear } from "../store";

type Props = { stops: Stop[]; enabled: boolean; reducedMotion: boolean; onDoor: () => void };

/**
 * First-person walk: velocity eases toward the input (walk, or run while Shift is held) so starts and stops
 * are smooth; a light head bob follows the stride; the lens widens a little at a run.
 */
export function Walker({ stops, enabled, reducedMotion, onDoor }: Props) {
  const boxes = useMemo(() => obstacles(stops), [stops]);
  const bounds = useMemo(() => boundsOf(stops, walk.radius, doorSequence.trigger), [stops]);
  const exhibits = useMemo(() => stops.flatMap((s) => (s.type === "exhibit" ? [{ slug: s.exhibit.slug, x: s.side * corridor.exhibitOffset, z: s.z }] : [])), [stops]);
  const gateZ = doorZ(stops);
  const motion = useRef({ x: 0, z: startZ(stops), vx: 0, vz: 0, stride: 0, bob: 0 });

  useEffect(() => setLook(0, 0), []);

  useFrame((state, delta) => {
    const m = motion.current;
    const dt = Math.min(delta, walk.maxDelta);
    const f = enabled ? forwardAxis() : 0;
    const s = enabled ? strafeAxis() : 0;
    if (enabled) turn(turnAxis() * walk.touchTurn * dt);
    const yaw = getYaw();
    const run = enabled && running() && (f !== 0 || s !== 0);
    const speed = (run ? walk.run : walk.speed) / (Math.hypot(f, s) || 1);
    const goalX = (-Math.sin(yaw) * f + Math.cos(yaw) * s) * speed;
    const goalZ = (-Math.cos(yaw) * f - Math.sin(yaw) * s) * speed;
    const rate = f !== 0 || s !== 0 ? walk.accelerate : walk.decelerate;
    m.vx = MathUtils.damp(m.vx, goalX, rate, dt);
    m.vz = MathUtils.damp(m.vz, goalZ, rate, dt);
    const before = { x: m.x, z: m.z };
    const p = { x: m.x + m.vx * dt, z: m.z + m.vz * dt };
    confine(p, walk.radius, bounds, boxes);
    // Keep the velocity honest after a collision so the visitor doesn't "push" into walls.
    if (dt > 0) {
      m.vx = (p.x - before.x) / dt;
      m.vz = (p.z - before.z) / dt;
    }
    m.x = p.x;
    m.z = p.z;
    const moving = Math.hypot(m.vx, m.vz);
    if (moving > 0.05) state.performance.regress();

    stage.fov = MathUtils.damp(stage.fov, run && !reducedMotion ? walk.runFov : 0, walk.fovDamping, dt);
    m.stride += moving * dt * walk.bob.stride;
    m.bob = MathUtils.damp(m.bob, reducedMotion ? 0 : Math.min(moving / walk.speed, 1.6), 6, dt);
    const bobY = Math.abs(Math.sin(m.stride * Math.PI)) * walk.bob.height * m.bob;
    const sway = Math.sin(m.stride * Math.PI) * walk.bob.sway * m.bob;

    if (enabled) {
      if (m.z <= bounds.front + 0.01) onDoor();
      const fx = -Math.sin(yaw);
      const fz = -Math.cos(yaw);
      let near: string | null = null;
      let best = walk.nearDistance;
      for (const item of exhibits) {
        const dx = item.x - m.x;
        const dz = item.z - m.z;
        const distance = Math.hypot(dx, dz);
        if (distance < best && (dx * fx + dz * fz) / distance > walk.facing) {
          best = distance;
          near = item.slug;
        }
      }
      const toDoor = m.z - gateZ;
      setNear(near);
      setAtDoor(!near && toDoor < door.promptDistance && Math.abs(m.x) < corridor.width / 2 && -fz > door.facing);
      setIndex(nearestStop(stops, m.z));
      setYear(Math.floor(yearAt(stops, m.z)));
    }
    state.camera.position.set(m.x + Math.cos(yaw) * sway, view.eyeHeight + bobY, m.z - Math.sin(yaw) * sway);
    state.camera.rotation.set(getPitch(), yaw, 0, "YXZ");
  });

  return null;
}
