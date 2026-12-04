"use client";

import { useSyncExternalStore } from "react";
import { guide } from "@/config/museum";
import type { Locale } from "@/lib/i18n";

export type GuideState = { speaking: boolean; subtitle: string; muted: boolean };

const silent: GuideState = { speaking: false, subtitle: "", muted: false };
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

export function speak(text: string, lang: Locale) {
  set({ subtitle: text, speaking: false });
  const speech = synth();
  if (!speech || current().muted) return;
  speech.cancel();
  const next = new SpeechSynthesisUtterance(text);
  next.lang = guide.voices[lang];
  next.rate = guide.rate;
  next.pitch = guide.pitch;
  next.onstart = () => utterance === next && set({ speaking: true });
  next.onend = next.onerror = () => utterance === next && set({ speaking: false });
  utterance = next;
  speech.speak(next);
}

export function stopGuide() {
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
