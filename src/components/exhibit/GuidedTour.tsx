"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { eraText } from "@/lib/era";
import { format } from "@/lib/i18n";
import type { GuideStep } from "@/lib/tour";
import type { Dictionary } from "@/server/dictionaries";
import { SpeculativeTag } from "./EventMeta";

type Props = {
  steps: GuideStep[];
  labels: Dictionary["tour"];
  /** Heading of each step's text: curator's note (room) or traveler's story (global tour). */
  lineLabel: string;
  speculativeLabel: string;
};

const buttonClass =
  "inline-flex min-h-12 items-center gap-3 rounded-label border px-5 font-mono text-label uppercase transition-colors disabled:opacity-40";

/** "Start the guided tour": a modal walk through the steps (←/→, Escape to exit). Native <dialog>: focus is trapped and restored. */
export function GuidedTour({ steps, labels, lineLabel, speculativeLabel }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState(0);
  const step = steps[index];
  if (!step) return null;

  const last = index === steps.length - 1;
  const crossesThreshold = step.kind === "speculative" && steps[index - 1]?.kind === "historical";
  const go = (delta: number) => setIndex((i) => Math.min(steps.length - 1, Math.max(0, i + delta)));

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowRight") go(1);
    else if (event.key === "ArrowLeft") go(-1);
    else return;
    event.preventDefault();
  };

  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={() => {
          setIndex(0);
          dialog.current?.showModal();
        }}
        className={`${buttonClass} border-accent bg-accent-tint text-accent hover:bg-accent hover:text-bg-0`}
      >
        {labels.start} <span aria-hidden>→</span>
      </button>

      <dialog
        ref={dialog}
        aria-label={labels.title}
        onKeyDown={onKeyDown}
        onClose={() => trigger.current?.focus()}
        className="m-auto max-h-full w-full max-w-2xl overflow-y-auto bg-transparent p-4 text-fg-0 backdrop:bg-bg-0/80 backdrop:backdrop-blur-glass"
      >
        <div className="rounded-panel border border-glass-border bg-glass-strong backdrop-blur-glass">
          <header className="flex items-center justify-between gap-4 border-b border-line px-6 py-4">
            <p aria-live="polite" className="font-mono text-label uppercase tabular-nums text-fg-1">
              {format(labels.step, { current: index + 1, total: steps.length })}
            </p>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="inline-flex min-h-11 items-center gap-2 font-mono text-label uppercase text-fg-1 hover:text-accent"
            >
              {labels.exit} <span aria-hidden>×</span>
            </button>
          </header>
          <div
            role="progressbar"
            aria-label={labels.progress}
            aria-valuemin={1}
            aria-valuemax={steps.length}
            aria-valuenow={index + 1}
            className="h-0.5 bg-line"
          >
            <div className="h-full bg-accent transition-all duration-500" style={{ width: `${((index + 1) / steps.length) * 100}%` }} />
          </div>

          <div key={step.slug} className="animate-reveal flex flex-col gap-5 p-6 lg:p-8">
            {crossesThreshold && (
              <p className="rounded-label border border-violet px-4 py-3 text-sm text-violet">{labels.threshold}</p>
            )}
            <p className="flex flex-wrap items-center gap-3 font-mono text-label uppercase">
              <time dateTime={step.date} className={`tabular-nums ${eraText[step.kind]}`}>{step.dateLabel}</time>
              {step.kind === "speculative" && <SpeculativeTag label={speculativeLabel} />}
            </p>
            <h2 className="font-display text-h2 font-light">{step.title}</h2>
            <div>
              <h3 className="font-mono text-label uppercase text-fg-2">{lineLabel}</h3>
              <p className="mt-2 text-lede text-fg-1">{step.line}</p>
            </div>
            <p className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {step.room && (
                <Link href={step.room.href} className="text-fg-1 underline decoration-line-strong underline-offset-4 hover:text-accent">
                  {labels.room} · {step.room.title}
                </Link>
              )}
              <Link href={step.href} className="text-accent underline decoration-accent underline-offset-4 hover:text-fg-0">
                {labels.open} →
              </Link>
            </p>
          </div>

          <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-6 py-4">
            <p className="hidden text-sm text-fg-2 sm:block">{labels.keys}</p>
            <div className="flex w-full gap-3 sm:w-auto">
              <button type="button" onClick={() => go(-1)} disabled={index === 0} className={`${buttonClass} flex-1 justify-center border-line-strong text-fg-1 hover:text-accent`}>
                <span aria-hidden>←</span> {labels.previous}
              </button>
              <button
                type="button"
                autoFocus
                onClick={() => (last ? dialog.current?.close() : go(1))}
                className={`${buttonClass} flex-1 justify-center border-accent bg-accent-tint text-accent hover:bg-accent hover:text-bg-0`}
              >
                {last ? labels.finish : labels.next} <span aria-hidden>→</span>
              </button>
            </div>
          </footer>
        </div>
      </dialog>
    </>
  );
}
