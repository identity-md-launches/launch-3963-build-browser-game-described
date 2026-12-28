// Every sound is made here from oscillators and noise: a light kitchen tune that
// hurries in the last ten seconds, a motor for each vacuum, and the effects.
// All of it goes to the kit's output, so volume, mute and pause just work.
import type { Kit } from '../platform/kit/types';
import type { Vac } from './vac';

export type SoundName = 'round' | 'go' | 'tick' | 'lead' | 'time' | 'full' | 'clink' | 'dash' | 'bump' | 'ram' | 'crumbs' | 'spill' | 'over' | 'crash' | 'won' | 'lost' | 'matchWon' | 'matchLost';

export interface SoundState { vacs: readonly [Vac, Vac]; playing: boolean; hurry: boolean; edge: boolean }

export interface Sound {
  update(dt: number, state: SoundState): void;
  /** strength 0 to 1; side -1 (left of the table) to 1 (right). */
  play(name: SoundName, strength?: number, side?: number): void;
}

const ROOT = 146.83;
const note = (semitones: number): number => ROOT * Math.pow(2, semitones / 12);
// Four bars in D dorian: bass notes on the beat, a plucked line over them. -99 is a rest.
const BASS: number[][] = [[-12, -5, -12, -3], [-7, 0, -7, 2], [-12, -5, -12, -9], [-5, 2, -5, -1]];
const LINE: number[][] = [
  [12, -99, 15, 14, -99, 12, 7, -99], [10, -99, 14, 17, -99, 14, 10, 9],
  [12, -99, 15, 19, -99, 17, 15, -99], [13, -99, 16, 14, 13, -99, 9, -99],
];

interface Motor { osc: OscillatorNode; whine: OscillatorNode; whineGain: GainNode; filter: BiquadFilterNode; gain: GainNode; pan: StereoPannerNode }

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const mix = ctx.createDynamicsCompressor();
  mix.threshold.value = -16;
  mix.ratio.value = 5;
  mix.connect(out);
  const music = ctx.createGain();
  music.gain.value = 0.3;
  music.connect(mix);
  const effects = ctx.createGain();
  effects.gain.value = 0.9;
  effects.connect(mix);

  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;

  // The room: a refrigerator's hum, always there and barely heard.
  const hum = ctx.createOscillator();
  hum.type = 'triangle';
  hum.frequency.value = 50;
  const humGain = ctx.createGain();
  humGain.gain.value = 0.035;
  hum.connect(humGain).connect(mix);
  hum.start();

  const motor = (): Motor => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = 80;
    const whine = ctx.createOscillator();
    whine.type = 'triangle';
    whine.frequency.value = 300;
    const whineGain = ctx.createGain();
    whineGain.gain.value = 0;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 400;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    const pan = ctx.createStereoPanner();
    osc.connect(filter).connect(gain);
    whine.connect(whineGain).connect(gain);
    gain.connect(pan).connect(mix);
    osc.start();
    whine.start();
    return { osc, whine, whineGain, filter, gain, pan };
  };
  const motors: Motor[] = [motor(), motor()];

  const tone = (type: OscillatorType, from: number, to: number, at: number, length: number, level: number, target: AudioNode): void => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, at);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + length);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.linearRampToValueAtTime(level, at + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(gain).connect(target);
    osc.start(at);
    osc.stop(at + length + 0.02);
  };
  const hiss = (kind: BiquadFilterType, from: number, to: number, at: number, length: number, level: number, target: AudioNode, q = 1): void => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, at);
    filter.frequency.exponentialRampToValueAtTime(Math.max(30, to), at + length);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(level, at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    source.connect(filter).connect(gain).connect(target);
    source.start(at, Math.random() * 0.9);
    source.stop(at + length + 0.02);
  };

  let nextBeat = 0;
  let beat = 0;
  let edgeIn = 0;
  const tune = (state: SoundState): void => {
    const now = ctx.currentTime;
    if (nextBeat < now - 0.3) nextBeat = now + 0.06;
    while (nextBeat < now + 0.14) {
      const step = beat % 32;
      const bar = Math.floor(step / 8);
      const slot = step % 8;
      const eighth = state.hurry ? 0.196 : 0.248;
      if (slot % 2 === 0) tone('triangle', note(BASS[bar][slot / 2]) / 2, note(BASS[bar][slot / 2]) / 2.02, nextBeat, 0.24, 0.5, music);
      const pitch = LINE[bar][slot];
      // On the menus only every other bar is played, so the tune breathes.
      if (pitch > -99 && (state.playing || bar % 2 === 0)) {
        tone('sine', note(pitch), note(pitch), nextBeat, 0.3, 0.26, music);
        tone('sine', note(pitch) * 4, note(pitch) * 3.98, nextBeat, 0.07, 0.07, music);
      }
      if (state.playing && slot % 2 === 1) hiss('highpass', 7000, 6000, nextBeat, 0.045, 0.1, music);
      if (state.hurry && slot % 2 === 0) tone('sine', 110, 48, nextBeat, 0.12, 0.6, music);
      // A light swing: long, short.
      nextBeat += eighth * (slot % 2 === 0 ? 1.14 : 0.86);
      beat += 1;
    }
  };

  return {
    update(dt, state) {
      if (ctx.state !== 'running') return;
      tune(state);
      const now = ctx.currentTime;
      for (let i = 0; i < 2; i += 1) {
        const v = state.vacs[i];
        const m = motors[i];
        const speed = Math.hypot(v.vx, v.vz);
        const base = i === 0 ? 86 : 68;
        m.osc.frequency.setTargetAtTime(base + speed * 9 + v.charge * 120 + (v.boost > 0 ? 30 : 0), now, 0.04);
        m.filter.frequency.setTargetAtTime(280 + speed * 110 + v.charge * 1300, now, 0.05);
        m.whine.frequency.setTargetAtTime((i === 0 ? 330 : 262) * Math.pow(2, v.charge * 1.6), now, 0.02);
        m.whineGain.gain.setTargetAtTime(v.charging ? 0.35 + v.charge * 0.5 : 0, now, 0.03);
        m.gain.gain.setTargetAtTime(state.playing && !v.landed ? (i === 0 ? 0.075 : 0.05) : 0, now, 0.08);
        m.pan.pan.setTargetAtTime(Math.max(-0.6, Math.min(0.6, v.x / 12)), now, 0.05);
      }
      // The player's cliff sensor beeps while it hangs over the edge.
      edgeIn -= dt;
      if (state.edge && edgeIn <= 0) {
        edgeIn = 0.17;
        tone('square', 1175, 1175, now, 0.05, 0.07, effects);
      }
    },
    play(name, strength = 1, side = 0) {
      if (ctx.state !== 'running') return;
      const now = ctx.currentTime;
      const pan = ctx.createStereoPanner();
      pan.pan.value = Math.max(-0.7, Math.min(0.7, side * 0.7));
      pan.connect(effects);
      const chime = (steps: number[], gap: number, length: number, level: number): void => {
        steps.forEach((step, i) => {
          tone('triangle', note(step), note(step), now + i * gap, length, level, pan);
          tone('sine', note(step + 12), note(step + 12), now + i * gap, length * 0.6, level * 0.4, pan);
        });
      };
      switch (name) {
        case 'round': chime([0, 7], 0.14, 0.3, 0.3); break;
        case 'go': chime([12, 19], 0.07, 0.45, 0.36); break;
        case 'tick': tone('square', 880, 880, now, 0.07, 0.13, pan); break;
        case 'lead': tone('triangle', strength > 0.5 ? 740 : 494, strength > 0.5 ? 988 : 370, now, 0.12, 0.24, pan); break;
        case 'time':
          // A bell: the clock has decided.
          for (const [ratio, level] of [[1, 0.4], [2.76, 0.2], [5.4, 0.1]]) tone('sine', 523 * ratio, 520 * ratio, now, 1.3 / Math.sqrt(ratio), level, pan);
          break;
        case 'full':
          tone('sine', 1318, 1330, now, 0.13, 0.2 * strength, pan);
          tone('sine', 1976, 1990, now + 0.05, 0.16, 0.16 * strength, pan);
          break;
        case 'clink':
          tone('sine', 2650, 2600, now, 0.22, 0.12 * strength, pan);
          tone('sine', 4120, 4080, now, 0.13, 0.07 * strength, pan);
          break;
        case 'dash':
          hiss('bandpass', 500 + strength * 500, 3600, now, 0.22 + strength * 0.16, 0.35 + strength * 0.35, pan, 0.8);
          tone('sawtooth', 150 + strength * 80, 60, now, 0.22, 0.14 + strength * 0.12, pan);
          break;
        case 'bump':
          tone('sine', 190, 80, now, 0.1, 0.25 + strength * 0.25, pan);
          hiss('bandpass', 1300, 500, now, 0.05, 0.22, pan, 1.4);
          break;
        case 'ram':
          tone('sine', 170, 42, now, 0.34, 0.6 + strength * 0.4, pan);
          hiss('lowpass', 2600 + strength * 2600, 300, now, 0.2, 0.55 + strength * 0.4, pan);
          tone('square', 640 - strength * 160, 210, now, 0.09, 0.16, pan);
          break;
        case 'crumbs':
          for (let i = 0; i < 7; i += 1) hiss('bandpass', 2400 + Math.random() * 2600, 3000, now + i * 0.034, 0.035, 0.42, pan, 5);
          tone('triangle', 420, 1180, now + 0.05, 0.24, 0.2, pan);
          break;
        case 'spill':
          hiss('lowpass', 1500, 320, now, 0.28, 0.42, pan, 3);
          tone('sine', 380, 720, now, 0.14, 0.12, pan);
          break;
        case 'over': tone('sine', 1250, 210, now, 0.75, 0.26, pan); break;
        case 'crash':
          hiss('lowpass', 4200, 180, now, 0.55, 0.9, pan);
          tone('sine', 120, 34, now, 0.4, 0.85, pan);
          for (let i = 0; i < 4; i += 1) tone('square', 500 + Math.random() * 900, 300, now + 0.08 + i * 0.07, 0.05, 0.1, pan);
          break;
        case 'won': chime([12, 16, 19, 24], 0.09, 0.4, 0.3); break;
        case 'lost': chime([12, 8, 5], 0.15, 0.4, 0.26); break;
        case 'matchWon': chime([12, 12, 19, 16, 19, 24], 0.12, 0.6, 0.32); break;
        case 'matchLost': chime([7, 5, 3, 0, -5], 0.17, 0.6, 0.28); break;
      }
    },
  };
}
