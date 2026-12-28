// The tune: a plucked string, a bass, a big drum and a wood block, written here
// note by note. Thirty-two bars before it comes round again. It gains a part with
// every round, and in the last ten seconds it hurries and turns dark.

export interface Mood {
  /** A match is being played, and not a menu. */
  playing: boolean;
  /** 0, 1 or 2: each round adds a part. */
  round: number;
  /** The last ten seconds. */
  hurry: boolean;
}

/** The two instruments every part is made of, played into the music's own output. */
export interface Band {
  tone(type: OscillatorType, from: number, to: number, at: number, length: number, level: number, target: AudioNode): void;
  hiss(kind: BiquadFilterType, from: number, to: number, at: number, length: number, level: number, target: AudioNode, q?: number): void;
}

const ROOT = 146.83;
const pitch = (semitones: number): number => ROOT * Math.pow(2, semitones / 12);
const REST = -99;
const _ = REST;

// Eight eighths to a bar, in semitones over D. The scale has five notes, like a festival flute's: D E G A B.
const CALL: number[][] = [
  [12, _, 14, 12, 9, _, 7, _], [9, 12, _, 14, 17, _, 14, _], [19, _, 17, 14, 12, _, 14, 9], [7, _, 9, 12, _, _, _, _],
  [12, _, 14, 12, 9, _, 7, _], [9, 12, _, 14, 17, _, 19, _], [21, 19, 17, _, 19, 17, 14, _], [12, _, 9, _, 12, _, _, _],
];
const REPLY: number[][] = [
  [5, _, 5, 7, 9, _, _, _], [12, 9, 7, _, 5, _, _, _], [7, _, 7, 9, 12, _, _, _], [14, 12, 9, _, 7, _, _, _],
  [17, _, 17, 19, 21, _, 19, 17], [19, _, 17, 14, 12, _, _, _], [14, 17, 14, 12, 9, 12, 9, 7], [5, _, 7, _, 9, _, 7, _],
];
const CALL_ROOTS = [0, 0, -5, -5, 0, -7, -5, 0];
const REPLY_ROOTS = [-7, -7, 0, 0, -7, 0, -10, -5];
/** The big drum: how hard on each eighth, for a calm bar and for a full one. */
const DRUM_CALM = [1, 0, 0, 0, 0.55, 0, 0, 0];
const DRUM_FULL = [1, 0, 0, 0.45, 0.7, 0, 0.5, 0.3];
const DRUM_LAST = [1, 0, 0.6, 0, 0.9, 0, 0.6, 0.45];
const BLOCK = [0, 0, 1, 0, 0, 0.6, 1, 0];

/** In the last seconds E and B are flattened, which makes the same tune a worried one. */
const darken = (note: number): number => {
  const step = ((note % 12) + 12) % 12;
  return step === 2 || step === 9 ? note - 1 : note;
};

export class Tune {
  private next = 0;
  private beat = 0;
  private wasPlaying = false;

  constructor(private band: Band, private out: AudioNode) {}

  /** The string: a bright attack that dulls at once, with an octave under it for body. */
  private pluck(note: number, at: number, level: number, length = 0.42): void {
    const { band, out } = this;
    const f = pitch(note);
    band.tone('sawtooth', f, f * 0.998, at, 0.07, level * 0.32, out);
    band.tone('triangle', f, f * 0.999, at, length, level * 0.62, out);
    band.tone('sine', f * 2, f * 2, at, length * 0.45, level * 0.2, out);
    band.hiss('bandpass', 3400, 2200, at, 0.018, level * 0.55, out, 1.2);
  }

  private drum(at: number, level: number): void {
    const { band, out } = this;
    band.tone('sine', 128, 52, at, 0.3, level * 0.95, out);
    band.tone('triangle', 196, 90, at, 0.07, level * 0.3, out);
    band.hiss('lowpass', 900, 160, at, 0.06, level * 0.4, out);
  }

  private block(at: number, level: number): void {
    this.band.tone('sine', 1080, 980, at, 0.045, level * 0.32, this.out);
    this.band.tone('triangle', 1630, 1500, at, 0.03, level * 0.14, this.out);
  }

  /** Called every frame; writes the notes of the next moments. */
  play(now: number, mood: Mood): void {
    // A match opens on the first bar.
    if (mood.playing !== this.wasPlaying) { this.wasPlaying = mood.playing; this.beat = 0; this.next = now + 0.1; }
    if (this.next < now - 0.3) this.next = now + 0.06;
    while (this.next < now + 0.14) {
      this.step(this.next, mood);
      const eighth = !mood.playing ? 0.3 : mood.hurry ? 0.19 : 0.252 - mood.round * 0.008;
      // A light swing: long, short.
      this.next += eighth * (this.beat % 2 === 0 ? 1.12 : 0.88);
      this.beat += 1;
    }
  }

  private step(at: number, mood: Mood): void {
    const { band, out } = this;
    const slot = this.beat % 8;
    const bar = Math.floor(this.beat / 8) % 32;
    const eight = bar % 8;
    // Call, call, reply, call.
    const part = Math.floor(bar / 8);
    const reply = part === 2;
    const line = reply ? REPLY : CALL;
    const root = (reply ? REPLY_ROOTS : CALL_ROOTS)[eight];
    const bend = (note: number): number => (mood.hurry ? darken(note) : note);
    const note = line[eight][slot];

    if (!mood.playing) {
      // On the menus the string plays on its own, with a low note under each bar, and leaves every fourth pair of bars empty.
      if (note !== REST && eight % 4 !== 3) this.pluck(note, at, 0.6, 0.7);
      if (slot === 0) band.tone('triangle', pitch(root - 12), pitch(root - 12), at, 1.5, 0.3, out);
      if (slot === 4 && eight % 2 === 1) this.block(at, 0.45);
      return;
    }

    if (note !== REST) {
      this.pluck(bend(note), at, reply ? 0.62 : 0.74);
      // From the second round on the reply is played an octave up as well, like a flute over the string.
      if (mood.round > 0 && (reply || part === 3)) band.tone('sine', pitch(bend(note) + 12), pitch(bend(note) + 12), at + 0.012, 0.34, 0.15, out);
    }
    const bass = slot === 0 ? root : slot === 3 ? root + 7 : slot === 4 ? root + 12 : slot === 6 ? root + 7 : REST;
    if (bass !== REST) {
      const f = pitch(bend(bass) - 12);
      band.tone('triangle', f, f, at, slot === 0 ? 0.4 : 0.22, 0.5, out);
      band.tone('sine', f, f, at, 0.2, 0.28, out);
    }
    const beatOf = mood.hurry ? DRUM_LAST : mood.round > 0 || reply ? DRUM_FULL : DRUM_CALM;
    if (beatOf[slot] > 0) this.drum(at, beatOf[slot] * (mood.hurry ? 0.95 : 0.72));
    if (BLOCK[slot] > 0) this.block(at, BLOCK[slot] * 0.7);
    if (slot % 2 === 1 || mood.round === 2) band.hiss('highpass', 7600, 6400, at, slot % 2 === 1 ? 0.045 : 0.025, 0.1, out);
    // A roll into every eighth bar.
    if (eight === 7 && slot >= 6) for (let i = 0; i < 2; i += 1) this.drum(at + 0.12 * i, 0.3 + 0.12 * (slot - 6) + 0.08 * i);
  }
}
