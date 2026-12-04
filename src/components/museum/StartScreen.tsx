"use client";

import { motion, useReducedMotion } from "motion/react";
import { hud } from "@/config/museum";

type Labels = { eyebrow: string; title: string; lede: string; begin: string; skip: string; hint: string };
type Props = { labels: Labels; onBegin: () => void; onSkip: () => void };

/** The museum's front step: the entrance hall waits, half lit, behind a quiet welcome. */
export function StartScreen({ labels, onBegin, onSkip }: Props) {
  const reduce = useReducedMotion();
  const line = (step: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : hud.shift },
    animate: { opacity: 1, y: 0 },
    transition: { delay: reduce ? 0 : 0.2 + step * 0.06, duration: reduce ? hud.reducedReveal : hud.panel, ease: hud.ease },
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? hud.reducedReveal : hud.reveal * 2, ease: hud.ease }}
      className="hud-legible absolute inset-0 flex flex-col justify-between bg-void/60 p-6 sm:p-12"
    >
      <p className="font-mono text-label uppercase text-fg-0">
        Humanity&nbsp;<span className="text-accent">2050</span>
      </p>
      <div className="flex max-w-reading flex-col items-start gap-6">
        <motion.p {...line(0)} className="font-mono text-label uppercase text-era-history">
          {labels.eyebrow}
        </motion.p>
        <motion.h2 {...line(1)} className="font-display text-h1 font-extralight text-fg-0">
          {labels.title}
        </motion.h2>
        <motion.p {...line(2)} className="text-lede text-fg-1">
          {labels.lede}
        </motion.p>
        <motion.div {...line(3)} className="flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={onBegin}
            className="flex min-h-11 items-center rounded-label border border-era-history bg-void/60 px-8 font-mono text-label uppercase text-fg-0 transition-colors hover:bg-era-history-tint"
          >
            {labels.begin}
          </button>
          <button
            type="button"
            onClick={onSkip}
            className="flex min-h-11 items-center font-mono text-label uppercase text-fg-1 underline-offset-4 hover:text-fg-0 hover:underline"
          >
            {labels.skip}
          </button>
        </motion.div>
        <motion.p {...line(4)} className="font-mono text-label text-fg-1">
          {labels.hint}
        </motion.p>
      </div>
    </motion.div>
  );
}
