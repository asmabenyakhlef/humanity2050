"use client";

import { useState, type PointerEvent } from "react";
import { setTouch, type TouchControl } from "@/scenes/Museum/input";

type Labels = { forward: string; back: string; turnLeft: string; turnRight: string; run: string; enter: string };
type Props = { labels: Labels; canEnter: boolean; onEnter: () => void };

const button =
  "pointer-events-auto flex size-14 touch-none select-none items-center justify-center rounded-full border border-line-strong bg-void/60 font-mono text-h3 text-fg-0 active:border-fg-1 disabled:opacity-30";

function Hold({ control, label, glyph }: { control: TouchControl; label: string; glyph: string }) {
  const press = (event: PointerEvent<HTMLButtonElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setTouch(control, true);
  };
  const release = () => setTouch(control, false);
  return (
    <button
      type="button"
      aria-label={label}
      className={button}
      onPointerDown={press}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
      onContextMenu={(event) => event.preventDefault()}
    >
      <span aria-hidden>{glyph}</span>
    </button>
  );
}

function RunToggle({ label }: { label: string }) {
  const [on, setOn] = useState(false);
  const toggle = () => {
    setOn(!on);
    setTouch("run", !on);
  };
  return (
    <button type="button" aria-pressed={on} aria-label={label} className={`${button} ${on ? "border-era-history text-era-history" : ""}`} onClick={toggle}>
      <span aria-hidden className="font-mono text-label">»</span>
    </button>
  );
}

export function TouchPad({ labels, canEnter, onEnter }: Props) {
  return (
    <div className="hidden w-full items-end justify-between pointer-coarse:flex">
      <div className="grid grid-cols-3 gap-2">
        <span />
        <Hold control="forward" label={labels.forward} glyph="↑" />
        <span />
        <Hold control="left" label={labels.turnLeft} glyph="↺" />
        <Hold control="back" label={labels.back} glyph="↓" />
        <Hold control="right" label={labels.turnRight} glyph="↻" />
      </div>
      <div className="flex gap-2">
        <RunToggle label={labels.run} />
        <button type="button" className={button} disabled={!canEnter} onClick={onEnter} aria-label={labels.enter}>
          <span aria-hidden className="font-mono text-label">E</span>
        </button>
      </div>
    </div>
  );
}
