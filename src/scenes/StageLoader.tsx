"use client";

import dynamic from "next/dynamic";
import { useCanRender3D } from "./useCanRender3D";

// three / R3F stay out of the server render and the initial route JS.
const Stage = dynamic(() => import("./Stage").then((m) => m.Stage), {
  ssr: false,
  loading: () => null,
});

export function StageLoader() {
  const canRender3D = useCanRender3D();
  return canRender3D ? <Stage /> : null;
}
