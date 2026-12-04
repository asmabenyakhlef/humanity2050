"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { intro } from "@/config/space";
import { easeInOut, lerp, progress } from "@/lib/ease";
import { LAST_YEAR, PRESENT_YEAR } from "@/lib/timeline";
import { elapsed } from "@/scenes/Museum/store";

export function IntroOverlay() {
  const reduce = useReducedMotion();
  const year = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    let frame = 0;
    const tick = () => {
      const node = year.current;
      if (node) {
        const t = elapsed();
        const count = reduce ? 1 : easeInOut(progress(t, 0, intro.fall));
        node.textContent = String(Math.round(lerp(PRESENT_YEAR, LAST_YEAR, count)));
        node.style.opacity = String(1 - progress(t, reduce ? 0 : intro.fall, intro.counterFade));
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduce]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <p ref={year} className="font-display text-display font-extralight tabular-nums text-fg-0">
        {PRESENT_YEAR}
      </p>
    </div>
  );
}
