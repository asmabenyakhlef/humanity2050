"use client";

import { Canvas } from "@react-three/fiber";
import { useRouter } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { TimelineNode } from "@/server/queries/events";
import { TimelineLabels } from "./Timeline/Labels";
import { TimelineScene } from "./Timeline/Scene";

export type StageLabels = { present: string; open: string };
type StageProps = { nodes: TimelineNode[]; lang: Locale; labels: StageLabels };

/**
 * The single Canvas, sized to the home hero and mounted on the homepage only (StageLoader).
 * Its DOM labels live in the same container, so nothing outlives the stage.
 */
export function Stage({ nodes, lang, labels }: StageProps) {
  const router = useRouter();
  const container = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  // Only animate while the hero is on screen and the tab is visible; otherwise render nothing.
  useEffect(() => {
    const el = container.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(Boolean(entry?.isIntersecting)));
    observer.observe(el);
    const onVisibility = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      ref={container}
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-svh"
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 1.75]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        camera={{ fov: 40, near: 0.1, far: 200, position: [0, 0.6, 9] }}
        // Text sits above the canvas, so pointer events come from the page; the canvas starts at the
        // page origin, so page coordinates map straight onto it.
        eventSource={document.body}
        eventPrefix="page"
      >
        <Suspense fallback={null}>
          <TimelineScene
            nodes={nodes}
            animate={onScreen && tabVisible}
            onSelect={(slug) => router.push(`/${lang}/event/${slug}`)}
          />
        </Suspense>
      </Canvas>
      <TimelineLabels nodes={nodes} labels={labels} />
    </div>
  );
}
