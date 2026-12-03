"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import type { TimelineNode } from "@/server/queries/events";
import type { StageLabels } from "./Stage";
import { useCanRender3D } from "./useCanRender3D";

// three / R3F stay out of the server render and the initial route JS.
const Stage = dynamic(() => import("./Stage").then((m) => m.Stage), {
  ssr: false,
  loading: () => null,
});

type Props = { nodes: TimelineNode[]; lang: Locale; labels: StageLabels };

export function StageLoader({ nodes, lang, labels }: Props) {
  const canRender3D = useCanRender3D();
  const pathname = usePathname();
  // Homepage of this layout's locale only: unmounted elsewhere, so no canvas, labels or WebGL
  // context outlive the hero. Matching the locale matters: after a language switch Next keeps the
  // other locale's root layout alive but hidden, and it would otherwise mount a second Stage.
  const isHome = pathname === `/${lang}` || pathname === `/${lang}/`;
  if (!canRender3D || !isHome) return null;
  return <Stage nodes={nodes} lang={lang} labels={labels} />;
}
