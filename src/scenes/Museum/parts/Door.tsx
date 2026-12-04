"use client";

import { useFrame } from "@react-three/fiber";
import { useCallback, useMemo, useRef } from "react";
import { Color, MathUtils, type Group, type MeshBasicMaterial, type PointLight, type ShaderMaterial } from "three";
import { corridor, door } from "@/config/museum";
import { lerp } from "@/lib/ease";
import type { MuseumMaterials } from "../materials";
import type { MuseumPalette } from "../palette";
import { floodParameters, haloParameters, setUniform } from "../shaders";
import { stage } from "../stage";
import { useCanvasTexture } from "../useCanvasTexture";

type Props = { z: number; name: string; route: string; palette: MuseumPalette; materials: MuseumMaterials };

const half = corridor.width / 2;
const side = half - door.width / 2;
const lintel = corridor.height - door.height;
const { surround, depth, seam, light, sign } = door;
const panel = { width: door.width / 2, thickness: 0.08 };

/** How close the visitor is to the door: 0 far away, 1 standing in front of it. */
const proximity = (cameraZ: number, z: number) => 1 - MathUtils.clamp((cameraZ - z - 2) / door.approach, 0, 1);

export function Door({ z, name, route, palette, materials }: Props) {
  const panels = useRef<(Group | null)[]>([]);
  const edges = useRef<(MeshBasicMaterial | null)[]>([]);
  const signMaterial = useRef<MeshBasicMaterial>(null);
  const seams = useRef<(MeshBasicMaterial | null)[]>([]);
  const flood = useRef<ShaderMaterial>(null);
  const pool = useRef<ShaderMaterial>(null);
  const lamp = useRef<PointLight>(null);
  const cyan = useMemo(() => new Color(palette.future), [palette.future]);
  const floodArgs = useMemo(() => floodParameters(palette.future, palette.present), [palette.future, palette.present]);
  const poolArgs = useMemo(() => haloParameters(palette.future, 0), [palette.future]);

  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = palette.present;
      ctx.font = `200 150px ${palette.fonts.display}`;
      ctx.letterSpacing = "40px";
      ctx.fillText(name.toUpperCase(), w / 2 + 20, h * 0.42);
      ctx.letterSpacing = "6px";
      ctx.font = `400 34px ${palette.fonts.mono}`;
      ctx.fillText(route, w / 2, h * 0.84);
    },
    [name, route, palette],
  );
  const texture = useCanvasTexture(1024, Math.round((1024 * sign.height) / sign.width), draw);

  useFrame((state) => {
    const near = proximity(state.camera.position.z, z);
    const glow = Math.max(near * near, stage.flood);
    panels.current.forEach((g, i) => {
      if (g) g.position.x = (i === 0 ? -1 : 1) * (panel.width / 2 + stage.door * panel.width);
    });
    edges.current.forEach((m) => m?.color.copy(cyan).multiplyScalar(lerp(1.2, 3, glow)));
    signMaterial.current?.color.copy(cyan).multiplyScalar(lerp(1.1, 2.2, glow));
    seams.current.forEach((m) => m?.color.copy(cyan).multiplyScalar(lerp(1.2, 2.4, glow) * (1 - stage.door)));
    setUniform(flood.current, "uIntensity", lerp(0.6, 9, stage.flood));
    setUniform(pool.current, "uOpacity", 0.15 + glow * 0.6);
    if (lamp.current) lamp.current.intensity = lerp(lerp(light.idle, light.near, near), light.open, stage.flood);
  });

  return (
    <group position={[0, 0, z]}>
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[s * (half - side / 2), corridor.height / 2, 0]} material={materials.trim}>
            <boxGeometry args={[side, corridor.height, depth]} />
          </mesh>
          <mesh position={[s * (door.width / 2 + surround / 2), (door.height + surround) / 2, 0]} material={materials.trim}>
            <boxGeometry args={[surround, door.height + surround, depth + 0.12]} />
          </mesh>
          <mesh position={[s * (door.width / 2 - 0.02), door.height / 2, depth / 2 + 0.065]}>
            <boxGeometry args={[0.04, door.height, 0.01]} />
            <meshBasicMaterial ref={(m) => void (edges.current[s === -1 ? 0 : 1] = m)} color={palette.future} toneMapped={false} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, door.height - 0.02, depth / 2 + 0.065]}>
        <boxGeometry args={[door.width, 0.04, 0.01]} />
        <meshBasicMaterial ref={(m) => void (edges.current[2] = m)} color={palette.future} toneMapped={false} />
      </mesh>
      <mesh position={[0, door.height + lintel / 2, 0]} material={materials.trim}>
        <boxGeometry args={[door.width, lintel, depth]} />
      </mesh>
      <mesh position={[0, door.height + surround / 2, 0]} material={materials.trim}>
        <boxGeometry args={[door.width + surround * 2, surround, depth + 0.12]} />
      </mesh>
      {[0, 1].map((i) => (
        <group key={i} ref={(g) => void (panels.current[i] = g)} position={[(i === 0 ? -1 : 1) * (panel.width / 2), door.height / 2, 0]}>
          <mesh>
            <boxGeometry args={[panel.width - seam, door.height, panel.thickness]} />
            <meshStandardMaterial color={palette.trim} metalness={0.92} roughness={0.26} />
          </mesh>
          <mesh position={[(i === 0 ? 1 : -1) * (panel.width / 2 - seam), 0, panel.thickness / 2 + 0.002]}>
            <planeGeometry args={[seam * 2, door.height]} />
            <meshBasicMaterial ref={(m) => void (seams.current[i] = m)} color={palette.future} toneMapped={false} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, sign.y, depth / 2 + 0.07]}>
        <planeGeometry args={[sign.width, sign.height]} />
        <meshBasicMaterial ref={signMaterial} map={texture} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.006, 3]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7, 7]} />
        <shaderMaterial ref={pool} args={[poolArgs]} />
      </mesh>
      <mesh position={[0, door.height / 2, -6]}>
        <planeGeometry args={[22, 14]} />
        <shaderMaterial ref={flood} args={[floodArgs]} />
      </mesh>
      <pointLight ref={lamp} position={[0, 2.4, 2]} color={palette.future} intensity={light.idle} distance={light.distance} decay={2} />
    </group>
  );
}
