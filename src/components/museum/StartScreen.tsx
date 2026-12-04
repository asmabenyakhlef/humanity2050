"use client";

import { motion, useReducedMotion } from "motion/react";
import { hud } from "@/config/museum";
import { PRESENT_YEAR } from "@/lib/timeline";

type Labels = { begin: string; skip: string; hint: string };
type Props = { labels: Labels; onBegin: () => void; onSkip: () => void };

export function StartScreen({ labels, onBegin, onSkip }: Props) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? hud.reducedReveal : hud.reveal * 2, ease: hud.ease }}
      className="absolute inset-0 flex flex-col items-center justify-center gap-10 bg-void p-6 text-center"
    >
      <p className="font-display text-display font-extralight tabular-nums text-era-history">{PRESENT_YEAR}</p>
      <button
        type="button"
        onClick={onBegin}
        className="flex min-h-11 items-center rounded-label border border-era-history px-8 font-mono text-label uppercase text-fg-0 transition-colors hover:bg-era-history-tint"
      >
        {labels.begin}
      </button>
      <p className="max-w-reading font-mono text-label text-fg-2">{labels.hint}</p>
      <button type="button" onClick={onSkip} className="flex min-h-11 items-center font-mono text-label uppercase text-fg-1 underline-offset-4 hover:text-fg-0 hover:underline">
        {labels.skip}
      </button>
    </motion.div>
  );
}
