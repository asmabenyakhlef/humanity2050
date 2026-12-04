"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { MathUtils } from "three";
import { camera as view, corridor, door } from "@/config/museum";
import { exit } from "@/config/story";
import { walk } from "@/config/space";
import { doorZ, nearestStop, pushOut, startZ, yearAt, type Stop } from "@/lib/corridor";
import { PERSON_RADIUS } from "@/lib/crowd";
import { avoid, boundsOf, confine, obstacles } from "@/lib/rooms";
import { confineStreet, onRoad, streetObstacles, type StreetLayout } from "@/lib/street";
import { crowdPositions } from "../people/People";
import { forwardAxis, getPitch, getYaw, running, setLook, strafeAxis, turn, turnAxis } from "../input";
import { stage } from "../stage";
import { setAtDoor, setIndex, setNear, setYear } from "../store";

/** In the museum (exhibits, the exit door) or out on the street (free walk on the pavement and the road). */
type Area = { kind: "museum"; onDoor: () => void } | { kind: "street"; layout: StreetLayout };
type Props = { stops: Stop[]; area: Area; enabled: boolean; reducedMotion: boolean };

/**
 * First-person walk: velocity eases toward the input (walk, or run while Shift is held) so starts and stops
 * are smooth; a light head bob follows the stride; the lens widens a little at a run.
 */
export function Walker({ stops, area, enabled, reducedMotion }: Props) {
  const street = area.kind === "street" ? area.layout : null;
  const boxes = useMemo(() => (street ? streetObstacles(street) : obstacles(stops)), [stops, street]);
  const bounds = useMemo(() => boundsOf(stops, walk.radius, exit.trigger), [stops]);
  const exhibits = useMemo(() => stops.flatMap((s) => (s.type === "exhibit" ? [{ slug: s.exhibit.slug, x: s.side * corridor.exhibitOffset, z: s.z }] : [])), [stops]);
  const gateZ = doorZ(stops);
  const motion = useRef({ x: 0, z: street ? doorZ(stops) - exit.outside : startZ(stops), vx: 0, vz: 0, stride: 0, bob: 0, y: 0 });

  useEffect(() => {
    if (area.kind === "street") setLook(exit.look.yaw, exit.look.pitch);
    else setLook(0, 0);
    // The museum is fully lit once the visitor walks (the entrance may have been skipped while the hall was half lit).
    if (area.kind === "museum") stage.dim = 1;
  }, [area.kind]);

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
    if (street) {
      confineStreet(p, walk.radius, street);
      for (const box of boxes) pushOut(p, walk.radius, box);
    } else {
      confine(p, walk.radius, bounds, boxes);
    }
    avoid(p, walk.radius, crowdPositions[street ? "street" : "museum"], PERSON_RADIUS);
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

    m.y = MathUtils.damp(m.y, street && onRoad(m.z, street) ? -0.12 : 0, 10, dt);

    if (enabled && area.kind === "museum") {
      if (m.z <= bounds.front + 0.01) area.onDoor();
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
    state.camera.position.set(m.x + Math.cos(yaw) * sway, view.eyeHeight + m.y + bobY, m.z - Math.sin(yaw) * sway);
    state.camera.rotation.set(getPitch(), yaw, 0, "YXZ");
  });

  return null;
}
