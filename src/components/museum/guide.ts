"use client";

import { useSyncExternalStore } from "react";
import { guide } from "@/config/museum";
import type { Locale } from "@/lib/i18n";

/** Two voices: the museum's guide, and the AI from 2046 (lower, slower). */
export type Speaker = "guide" | "ai";
export type GuideState = { speaking: boolean; subtitle: string; speaker: Speaker; muted: boolean };

const silent: GuideState = { speaking: false, subtitle: "", speaker: "guide", muted: false };
let state: GuideState | undefined;
let utterance: SpeechSynthesisUtterance | null = null;
const listeners = new Set<() => void>();

function readMuted() {
  try {
    return localStorage.getItem(guide.storageKey) === "1";
  } catch {
    return false;
  }
}

function saveMuted(muted: boolean) {
  try {
    localStorage.setItem(guide.storageKey, muted ? "1" : "0");
    return true;
  } catch {
    return false;
  }
}

function current(): GuideState {
  state ??= { ...silent, muted: readMuted() };
  return state;
}

function set(patch: Partial<GuideState>) {
  state = { ...current(), ...patch };
  listeners.forEach((listener) => listener());
}

const synth = () => ("speechSynthesis" in window ? window.speechSynthesis : null);

type SpeakOptions = { speaker?: Speaker; onEnd?: () => void };

let sequence = 0;

/** Shows the line as a subtitle and says it aloud. Returns false when it will not be heard (muted, no speech). */
export function speak(text: string, lang: Locale, options: SpeakOptions = {}): boolean {
  sequence++;
  return say(text, lang, options);
}

const reading = (text: string) => Math.min(Math.max(text.length * guide.reading.perChar, guide.reading.min), guide.reading.max) * 1000;
const sentences = (text: string) => text.match(/[^.!?…]+(?:[.!?…]+["»”’)]*|$)/g)?.map((s) => s.trim()).filter(Boolean) ?? [];

export function speakAll(text: string, lang: Locale, speaker: Speaker = "guide") {
  const id = ++sequence;
  const lines = sentences(text);
  const next = (i: number) => {
    const line = lines[i];
    if (id !== sequence || line === undefined) return;
    let done = false;
    const advance = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      next(i + 1);
    };
    const heard = say(line, lang, { speaker, onEnd: advance });
    const timer = setTimeout(advance, heard ? reading(line) * 2 : reading(line));
  };
  next(0);
}

function say(text: string, lang: Locale, { speaker = "guide", onEnd }: SpeakOptions): boolean {
  set({ subtitle: text, speaker, speaking: false });
  const speech = synth();
  if (!speech || current().muted) return false;
  speech.cancel();
  const next = new SpeechSynthesisUtterance(text);
  const voice = guide.speakers[speaker];
  next.lang = guide.voices[lang];
  next.rate = voice.rate;
  next.pitch = voice.pitch;
  next.onstart = () => utterance === next && set({ speaking: true });
  next.onend = next.onerror = () => {
    if (utterance !== next) return;
    set({ speaking: false });
    onEnd?.();
  };
  utterance = next;
  speech.speak(next);
  return true;
}

export function stopGuide() {
  sequence++;
  utterance = null;
  synth()?.cancel();
  set({ speaking: false, subtitle: "" });
}

export function setMuted(muted: boolean) {
  saveMuted(muted);
  if (muted) {
    utterance = null;
    synth()?.cancel();
  }
  set({ muted, speaking: false });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useGuide(): GuideState {
  return useSyncExternalStore(subscribe, current, () => silent);
}

export function unlockSpeech() {
  synth()?.speak(new SpeechSynthesisUtterance(""));
}
