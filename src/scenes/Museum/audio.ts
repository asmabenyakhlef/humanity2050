"use client";

import { sound } from "@/config/space";

export type Ambience = "none" | "corridor" | "street" | "space";

type Engine = { ctx: AudioContext; master: GainNode; noise: AudioBuffer; beds: Record<Exclude<Ambience, "none">, GainNode> };

let engine: Engine | null = null;

function createNoise(ctx: AudioContext) {
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

function drone(ctx: AudioContext, out: AudioNode, notes: number[], type: OscillatorType) {
  notes.forEach((frequency, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = i === 0 ? "sine" : type;
    osc.frequency.value = frequency;
    osc.detune.value = (i % 2 === 0 ? 1 : -1) * 4 * i;
    gain.gain.value = 1 / (notes.length + i);
    osc.connect(gain).connect(out);
    osc.start();
  });
}

function lfo(ctx: AudioContext, target: AudioParam, rate: number, depth: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.value = rate;
  gain.gain.value = depth;
  osc.connect(gain).connect(target);
  osc.start();
}

function corridorBed(ctx: AudioContext, master: GainNode) {
  const { corridor } = sound;
  const bed = ctx.createGain();
  bed.gain.value = 0;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = corridor.filter;
  lfo(ctx, filter.frequency, corridor.lfo, corridor.lfoDepth);
  drone(ctx, filter, corridor.notes, "triangle");
  filter.connect(bed).connect(master);
  return bed;
}

function spaceBed(ctx: AudioContext, master: GainNode, noise: AudioBuffer) {
  const { space } = sound;
  const bed = ctx.createGain();
  bed.gain.value = 0;
  const swell = ctx.createGain();
  swell.gain.value = 1 - space.lfoDepth;
  lfo(ctx, swell.gain, space.lfo, space.lfoDepth);
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = space.filter;
  drone(ctx, filter, space.notes, "sine");
  filter.connect(swell);
  const air = ctx.createBufferSource();
  air.buffer = noise;
  air.loop = true;
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = space.airFrequency;
  const airGain = ctx.createGain();
  airGain.gain.value = space.air;
  air.connect(band).connect(airGain).connect(swell);
  air.start();
  swell.connect(bed).connect(master);
  return bed;
}

/** Evening traffic heard from the pavement: low filtered noise that swells and recedes. */
function streetBed(ctx: AudioContext, master: GainNode, noise: AudioBuffer) {
  const { street } = sound;
  const bed = ctx.createGain();
  bed.gain.value = 0;
  const source = ctx.createBufferSource();
  source.buffer = noise;
  source.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = street.filter;
  lfo(ctx, filter.frequency, street.lfo, street.lfoDepth);
  source.connect(filter).connect(bed).connect(master);
  source.start();
  return bed;
}

export function unlockAudio(muted: boolean) {
  if (!engine) {
    const ctx = new AudioContext();
    const master = ctx.createGain();
    master.gain.value = muted ? 0 : sound.master;
    master.connect(ctx.destination);
    const noise = createNoise(ctx);
    engine = { ctx, master, noise, beds: { corridor: corridorBed(ctx, master), street: streetBed(ctx, master, noise), space: spaceBed(ctx, master, noise) } };
  }
  void engine.ctx.resume();
}

export function setAudioMuted(muted: boolean) {
  if (!engine) return;
  engine.master.gain.setTargetAtTime(muted ? 0 : sound.master, engine.ctx.currentTime, 0.05);
}

export function setAmbience(kind: Ambience) {
  if (!engine) return;
  const { ctx, beds } = engine;
  (Object.keys(beds) as (keyof typeof beds)[]).forEach((bed) =>
    beds[bed].gain.setTargetAtTime(kind === bed ? sound[bed].volume : 0, ctx.currentTime, sound.fade / 3),
  );
}

function envelope(ctx: AudioContext, peak: number, attack: number, duration: number) {
  const gain = ctx.createGain();
  const now = ctx.currentTime;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peak, now + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  return gain;
}

export function whoosh(duration: number) {
  if (!engine) return;
  const { ctx, master, noise } = engine;
  const now = ctx.currentTime;
  const source = ctx.createBufferSource();
  source.buffer = noise;
  source.loop = true;
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.setValueAtTime(sound.whoosh.low, now);
  band.frequency.exponentialRampToValueAtTime(sound.whoosh.high, now + duration * 0.6);
  band.frequency.exponentialRampToValueAtTime(sound.whoosh.low, now + duration);
  source.connect(band).connect(envelope(ctx, sound.whoosh.volume, duration * 0.4, duration)).connect(master);
  source.start(now);
  source.stop(now + duration);
}

/** A deep electric drone; the ship's is longer and lower. */
export function hum(duration: number = sound.hum.duration, frequency: number = sound.hum.frequency) {
  if (!engine) return;
  const { ctx, master } = engine;
  const { filter, volume } = sound.hum;
  const now = ctx.currentTime;
  const low = ctx.createBiquadFilter();
  low.type = "lowpass";
  low.frequency.value = filter;
  const out = envelope(ctx, volume, 0.3, duration);
  low.connect(out).connect(master);
  [frequency, frequency * 2].forEach((f, i) => {
    const osc = ctx.createOscillator();
    osc.type = i === 0 ? "sine" : "sawtooth";
    osc.frequency.value = f;
    osc.connect(low);
    osc.start(now);
    osc.stop(now + duration);
  });
}

export function click() {
  if (!engine) return;
  const { ctx, master } = engine;
  const { frequency, volume, duration } = sound.click;
  const osc = ctx.createOscillator();
  osc.frequency.value = frequency;
  osc.connect(envelope(ctx, volume, 0.005, duration)).connect(master);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}
