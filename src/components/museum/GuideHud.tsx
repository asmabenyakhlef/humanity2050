"use client";

import { setMuted, useGuide } from "./guide";

type Labels = { mute: string; unmute: string; subtitles: string; ai: { name: string } };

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

/** The guide's words, or the AI's (cyan, with its name). */
export function Subtitles({ labels }: { labels: Labels }) {
  const { subtitle, speaker } = useGuide();
  const ai = speaker === "ai" && subtitle;
  return (
    <p
      aria-live="polite"
      aria-label={labels.subtitles}
      className={`max-w-reading rounded-label px-4 py-2 text-center text-body text-balance ${ai ? "text-era-future" : "text-fg-0"} ${subtitle ? "bg-void/70" : ""}`}
    >
      {ai && <span className="mr-2 font-mono text-label uppercase">{labels.ai.name} —</span>}
      {subtitle}
    </p>
  );
}
