"use client";

import { setMuted, useGuide } from "./guide";

type Labels = { mute: string; unmute: string; subtitles: string };

export function MuteToggle({ labels }: { labels: Labels }) {
  const { muted } = useGuide();
  return (
    <button
      type="button"
      onClick={() => setMuted(!muted)}
      className="pointer-events-auto flex min-h-11 items-center gap-2 font-mono text-label uppercase text-fg-1 hover:text-fg-0"
    >
      <span aria-hidden className={`size-2 rounded-full ${muted ? "border border-fg-2" : "bg-museum-present"}`} />
      {muted ? labels.unmute : labels.mute}
    </button>
  );
}

export function Subtitles({ labels }: { labels: Labels }) {
  const { subtitle } = useGuide();
  return (
    <p
      aria-live="polite"
      aria-label={labels.subtitles}
      className={`max-w-reading rounded-label px-4 py-2 text-center text-body text-fg-0 text-balance ${subtitle ? "bg-void/70" : ""}`}
    >
      {subtitle}
    </p>
  );
}
