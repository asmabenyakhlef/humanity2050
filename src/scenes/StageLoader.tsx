"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import type { TimelineMarker } from "@/server/queries/events";
import { useCanRender3D } from "./useCanRender3D";

// three / R3F stay out of the server render and the initial route JS.
const Stage = dynamic(() => import("./Stage").then((m) => m.Stage), {
  ssr: false,
  loading: () => null,
});

const HOME = /^\/[a-z]{2}\/?$/;

export function StageLoader({ markers }: { markers: TimelineMarker[] }) {
  const canRender3D = useCanRender3D();
  const pathname = usePathname();
  if (!canRender3D) return null;
  // Stays mounted across routes (persistent Canvas); only shown behind the home hero for now.
  return <Stage markers={markers} visible={HOME.test(pathname)} />;
}
