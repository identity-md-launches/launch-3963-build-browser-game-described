// Every sound is made here from oscillators and noise: the hum of the room, a
// motor for each vacuum and the effects. The tune they play over is in music.ts.
// All of it goes to the kit's output, so volume, mute and pause just work.
import type { Kit } from '../platform/kit/types';
import { Tune } from './music';
import type { Vac } from './vac';

export type SoundName = 'round' | 'go' | 'tick' | 'lead' | 'time' | 'full' | 'sputter' | 'clink' | 'dash' | 'bump' | 'ram' | 'crumbs' | 'patter' | 'spent' | 'spill' | 'gasp' | 'applause' | 'over' | 'crash' | 'won' | 'lost' | 'matchWon' | 'matchLost';

export interface SoundState { vacs: readonly [Vac, Vac]; playing: boolean; round: number; hurry: boolean; edge: boolean }

export interface Sound {
  update(dt: number, state: SoundState): void;
  /** strength 0 to 1; side -1 (left of the table) to 1 (right). */
  play(name: SoundName, strength?: number, side?: number): void;
}

const ROOT = 146.83;
const note = (semitones: number): number => ROOT * Math.pow(2, semitones / 12);

interface Motor { osc: OscillatorNode; whine: OscillatorNode; whineGain: GainNode; air: BiquadFilterNode; airGain: GainNode; filter: BiquadFilterNode; gain: GainNode; pan: StereoPannerNode }

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const mix = ctx.createDynamicsCompressor();
  mix.threshold.value = -16;
  mix.ratio.value = 5;
  // The last stage only catches peaks, so that three things at once do not crackle.
  const roof = ctx.createDynamicsCompressor();
  roof.threshold.value = -5;
  roof.knee.value = 2;
  roof.ratio.value = 18;
  roof.attack.value = 0.002;
  roof.release.value = 0.12;
  mix.connect(roof).connect(out);
  const music = ctx.createGain();
  music.gain.value = 0.26;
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
    // The rush of air through it, which rises with the speed.
    const breath = ctx.createBufferSource();
    breath.buffer = noise;
    breath.loop = true;
    const air = ctx.createBiquadFilter();
    air.type = 'bandpass';
    air.frequency.value = 700;
    air.Q.value = 0.9;
    const airGain = ctx.createGain();
    airGain.gain.value = 0;
    breath.connect(air).connect(airGain).connect(gain);
    breath.start(0, Math.random() * 0.9);
    gain.connect(pan).connect(mix);
    osc.start();
    whine.start();
    return { osc, whine, whineGain, air, airGain, filter, gain, pan };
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

  const tune = new Tune({ tone, hiss }, music);
  let edgeIn = 0;
  /** Until when the tune steps back for a jingle. */
  let hushed = 0;
  const hush = (seconds: number): void => { hushed = Math.max(hushed, ctx.currentTime + seconds); };

  return {
    update(dt, state) {
      if (ctx.state !== 'running') return;
      const now = ctx.currentTime;
      tune.play(now, { playing: state.playing, round: state.round, hurry: state.hurry });
      music.gain.setTargetAtTime(now < hushed ? 0.12 : state.playing ? 0.29 : 0.26, now, now < hushed ? 0.05 : 0.35);
      for (let i = 0; i < 2; i += 1) {
        const v = state.vacs[i];
        const m = motors[i];
        const speed = Math.hypot(v.vx, v.vz);
        const base = i === 0 ? 86 : 68;
        m.osc.frequency.setTargetAtTime(base + speed * 9 + v.charge * 120 + (v.boost > 0 ? 30 : 0), now, 0.04);
        m.filter.frequency.setTargetAtTime(280 + speed * 110 + v.charge * 1300, now, 0.05);
        m.whine.frequency.setTargetAtTime((i === 0 ? 330 : 262) * Math.pow(2, v.charge * 1.6), now, 0.02);
        m.whineGain.gain.setTargetAtTime(v.charging ? 0.35 + v.charge * 0.5 : 0, now, 0.03);
        m.air.frequency.setTargetAtTime(600 + speed * 190 + v.charge * 900, now, 0.06);
        m.airGain.gain.setTargetAtTime(0.25 + Math.min(1.5, speed * 0.12) + (v.wet ? 0.5 : 0), now, 0.06);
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
      const clack = (when: number, level: number): void => {
        tone('sine', 1460, 1390, when, 0.07, level, pan);
        tone('triangle', 2350, 2200, when, 0.035, level * 0.6, pan);
        hiss('bandpass', 2600, 1800, when, 0.02, level * 0.7, pan, 1.5);
      };
      switch (name) {
        case 'round':
          // Two wooden sticks, as before a sumo bout: slow at first, then quicker.
          for (const t of [0, 0.42, 0.72, 0.92, 1.05, 1.14]) clack(now + t, t < 0.5 ? 0.42 : 0.3);
          break;
        case 'go':
          tone('sine', 120, 40, now, 0.55, 0.9, pan);
          hiss('lowpass', 1400, 200, now, 0.12, 0.45, pan);
          chime([12, 19, 24], 0.05, 0.4, 0.26);
          break;
        case 'tick': clack(now, 0.3); tone('square', 880, 880, now, 0.08, 0.16, pan); break;
        case 'lead': tone('triangle', strength > 0.5 ? 740 : 494, strength > 0.5 ? 988 : 370, now, 0.16, 0.36, pan); break;
        case 'time':
          // A bell: the clock has decided.
          for (const [ratio, level] of [[1, 0.4], [2.76, 0.2], [5.4, 0.1]]) tone('sine', 523 * ratio, 520 * ratio, now, 1.3 / Math.sqrt(ratio), level, pan);
          break;
        case 'full':
          tone('sine', 1318, 1330, now, 0.15, 0.3 * strength, pan);
          tone('sine', 1976, 1990, now + 0.05, 0.18, 0.24 * strength, pan);
          break;
        case 'sputter':
          // Let go too soon: the motor coughs and nothing comes of it.
          tone('square', 150, 95, now, 0.07, 0.13, pan);
          tone('square', 125, 80, now + 0.09, 0.08, 0.1, pan);
          hiss('lowpass', 900, 250, now, 0.16, 0.25, pan, 1);
          break;
        case 'clink':
          tone('sine', 2650, 2600, now, 0.22, 0.12 * strength, pan);
          tone('sine', 4120, 4080, now, 0.13, 0.07 * strength, pan);
          break;
        case 'dash':
          hiss('bandpass', 500 + strength * 500, 3600, now, 0.24 + strength * 0.18, 0.95 + strength * 0.7, pan, 0.8);
          tone('sawtooth', 150 + strength * 80, 60, now, 0.24, 0.26 + strength * 0.16, pan);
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
          for (let i = 0; i < 7; i += 1) hiss('bandpass', 2400 + Math.random() * 2600, 3000, now + i * 0.034, 0.04, 0.95, pan, 4);
          tone('triangle', 420, 1180, now + 0.05, 0.26, 0.32, pan);
          break;
        case 'spill':
          hiss('lowpass', 1500, 320, now, 0.34, 0.85, pan, 3);
          tone('sine', 300, 760, now, 0.2, 0.24, pan);
          break;
        case 'patter':
          // Fresh crumbs drop on the wood.
          for (let i = 0; i < 6; i += 1) tone('sine', 500 + Math.random() * 500, 260, now + i * 0.028 + Math.random() * 0.02, 0.05, 0.2 * strength, pan);
          break;
        case 'spent':
          tone('triangle', 700, 330, now, 0.22, 0.24, pan);
          break;
        case 'gasp':
          // The lid lifts, the spoons shift: the crowd draws breath.
          hiss('bandpass', 500, 1500, now, 0.45, 2 * strength, pan, 2);
          for (let i = 0; i < 3; i += 1) tone('sine', 1900 + Math.random() * 900, 1800, now + 0.05 + i * 0.06, 0.09, 0.11 * strength, pan);
          break;
        case 'applause':
          // Spoons on pots and cups, thick at first and thinning out.
          for (let i = 0; i < 26 * strength; i += 1) {
            const when = now + 0.12 + Math.pow(Math.random(), 1.5) * (0.9 + strength * 0.7);
            const f = 900 + Math.random() * 2300;
            tone(i % 3 === 0 ? 'triangle' : 'sine', f, f * 0.97, when, 0.05 + Math.random() * 0.09, 0.08 + Math.random() * 0.09, pan);
          }
          break;
        case 'over': tone('sine', 1250, 210, now, 0.75, 0.26, pan); hiss('bandpass', 1400, 300, now, 0.6, 0.3, pan, 1.5); hush(1.3); break;
        case 'crash':
          hiss('lowpass', 4200, 180, now, 0.55, 0.9, pan);
          tone('sine', 120, 34, now, 0.4, 0.85, pan);
          for (let i = 0; i < 4; i += 1) tone('square', 500 + Math.random() * 900, 300, now + 0.08 + i * 0.07, 0.05, 0.1, pan);
          break;
        // The same five notes as the tune, so a jingle never rubs against it.
        case 'won': hush(1.1); chime([12, 14, 19, 24], 0.09, 0.4, 0.3); break;
        case 'lost': hush(1.1); chime([12, 9, 5], 0.15, 0.4, 0.26); break;
        case 'matchWon':
          hush(2.6);
          chime([12, 14, 19, 14, 19, 24, 26, 31], 0.13, 0.6, 0.3);
          for (const t of [0, 0.26, 0.52, 0.78, 0.91]) tone('sine', 130, 48, now + t, 0.35, 0.6, pan);
          break;
        case 'matchLost':
          hush(2.4);
          chime([7, 5, 2, 0, -5], 0.2, 0.7, 0.28);
          tone('sine', 110, 40, now + 0.8, 0.7, 0.6, pan);
          break;
      }
    },
  };
}
