"use client";

import { useFrame } from "@react-three/fiber";
import { useCallback, useRef } from "react";
import type { Group } from "three";
import { corridor, door } from "@/config/museum";
import type { MuseumMaterials } from "../materials";
import type { MuseumPalette } from "../palette";
import { stage } from "../stage";
import { useCanvasTexture } from "../useCanvasTexture";

type Props = { z: number; name: string; palette: MuseumPalette; materials: MuseumMaterials };

const half = corridor.width / 2;
const side = half - door.width / 2 - door.surround;
const lintel = corridor.height - door.height - door.surround;
const { surround, depth, sign, glass } = door;
const leaf = { width: door.width / 2, thickness: 0.06 };

/** A green exit sign: running figure, arrow, then the word. */
function drawExit(ctx: CanvasRenderingContext2D, w: number, h: number, name: string, palette: MuseumPalette) {
  ctx.fillStyle = palette.exit;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = palette.text;
  ctx.fillStyle = palette.text;
  ctx.lineWidth = h * 0.07;
  ctx.lineCap = "round";
  const x = h * 0.55;
  const y = h * 0.5;
  const u = h * 0.11;
  ctx.beginPath();
  ctx.arc(x + u * 0.6, y - u * 2.6, u * 0.75, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + u * 0.3, y - u * 1.5);
  ctx.lineTo(x - u * 0.3, y + u * 0.6);
  ctx.moveTo(x - u * 0.3, y + u * 0.6);
  ctx.lineTo(x + u * 1.2, y + u * 1.4);
  ctx.lineTo(x + u * 1.1, y + u * 3);
  ctx.moveTo(x - u * 0.3, y + u * 0.6);
  ctx.lineTo(x - u * 1.4, y + u * 3);
  ctx.moveTo(x - u * 1.6, y - u * 0.6);
  ctx.lineTo(x + u * 0.2, y - u * 1.2);
  ctx.lineTo(x + u * 1.8, y - u * 0.2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(h * 1.05, y);
  ctx.lineTo(h * 1.5, y);
  ctx.moveTo(h * 1.32, y - u * 1.6);
  ctx.lineTo(h * 1.5, y);
  ctx.lineTo(h * 1.32, y + u * 1.6);
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `600 ${Math.round(h * 0.46)}px ${palette.fonts.display}`;
  ctx.fillText(name.toUpperCase(), (h * 1.6 + w) / 2, y + h * 0.03, w - h * 1.8);
}

/** The museum's exit: a double door with frosted windows and push bars under a lit exit sign. It opens outwards, onto the street. */
export function Door({ z, name, palette, materials }: Props) {
  const leaves = useRef<(Group | null)[]>([]);
  const draw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => drawExit(ctx, w, h, name, palette), [name, palette]);
  const texture = useCanvasTexture(512, Math.round((512 * sign.height) / sign.width), draw);

  useFrame(() => {
    leaves.current.forEach((g, i) => {
      if (g) g.rotation.y = (i === 0 ? 1 : -1) * stage.door * door.swing;
    });
  });

  return (
    <group position={[0, 0, z]}>
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[s * (half - side / 2), corridor.height / 2, 0]} material={materials.wall}>
            <boxGeometry args={[side, corridor.height, depth]} />
          </mesh>
          <mesh position={[s * (door.width / 2 + surround / 2), (door.height + surround) / 2, 0]} material={materials.trim}>
            <boxGeometry args={[surround, door.height + surround, depth + 0.08]} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, door.height + surround / 2, 0]} material={materials.trim}>
        <boxGeometry args={[door.width + surround * 2, surround, depth + 0.08]} />
      </mesh>
      <mesh position={[0, corridor.height - lintel / 2, 0]} material={materials.wall}>
        <boxGeometry args={[door.width + surround * 2, lintel, depth]} />
      </mesh>
      {[-1, 1].map((s, i) => (
        <group key={s} ref={(g) => void (leaves.current[i] = g)} position={[s * door.width / 2, 0, -depth / 2 + leaf.thickness]}>
          <group position={[-s * leaf.width / 2, 0, 0]}>
            <mesh position={[0, door.height / 2, 0]} material={materials.trim}>
              <boxGeometry args={[leaf.width - 0.01, door.height, leaf.thickness]} />
            </mesh>
            {[-1, 1].map((face) => (
              <group key={face} position={[0, 0, face * (leaf.thickness / 2 + 0.004)]} rotation={[0, face < 0 ? Math.PI : 0, 0]}>
                <mesh position={[0, glass.y, 0]}>
                  <planeGeometry args={[glass.width, glass.height]} />
                  <meshStandardMaterial color={palette.window} emissive={palette.window} emissiveIntensity={0.25} roughness={0.2} transparent opacity={0.55} />
                </mesh>
                <mesh position={[0, 1.02, 0.04]} rotation={[0, 0, Math.PI / 2]} material={materials.fixture}>
                  <cylinderGeometry args={[0.02, 0.02, leaf.width * 0.78, 10]} />
                </mesh>
              </group>
            ))}
          </group>
        </group>
      ))}
      <mesh position={[0, sign.y, depth / 2 + 0.04]}>
        <boxGeometry args={[sign.width, sign.height, 0.06]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <pointLight position={[0, sign.y - 0.3, 1.2]} color={palette.exit} intensity={door.light} distance={4.5} decay={2} />
    </group>
  );
}
