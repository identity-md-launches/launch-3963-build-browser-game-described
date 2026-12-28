// The match: three rounds at most, the first to two wins. A round lasts exactly
// 30 seconds of play, or until one of them is off the table.
import { ageTable, createTable, layTable, onSpill, type Table } from './table';
import { BOOST_SECONDS, collide, createVac, dropVac, fromMiddle, placeVac, rollVac, TABLE, type Bump, type Drive, type Vac } from './vac';

export const ROUND_SECONDS = 30;
export const ROUNDS = 3;
export const TO_WIN = 2;
/** When the clock starts to matter: the rings, the hurry in the music and the change of objective. */
export const LAST_SECONDS = 10;
export const YOU = 0;
export const RIVAL = 1;
const START_AT = 4;
const READY_FIRST = 2.4;
const READY = 1.6;
const SETTLE = 2.8;
const STEP = 1 / 120;

export type Stage = 'ready' | 'live' | 'settled' | 'done';
/** push: rammed off. slip: went over on its own. time: the clock ran out. */
export type How = 'push' | 'slip' | 'time';
export interface RoundResult { winner: number; how: How; left: number; you: number; rival: number }

export type MatchEvent =
  | { kind: 'round'; round: number }
  | { kind: 'go' }
  | { kind: 'tick'; left: number }
  | { kind: 'dash'; who: number; power: number }
  | { kind: 'full'; who: number }
  | { kind: 'sputter'; who: number }
  | { kind: 'bump'; bump: Bump; points: number }
  | { kind: 'lead'; who: number }
  | { kind: 'crumbs'; who: number; pile: number; x: number; z: number }
  | { kind: 'spill'; who: number }
  | { kind: 'over'; who: number }
  | { kind: 'crash'; who: number }
  | { kind: 'settled'; result: RoundResult }
  | { kind: 'done'; winner: number };

export interface Tally { rams: number; hardest: number; crumbs: number }

const STILL: Drive = { x: 0, z: 0, trim: 0, charge: false };

export class Match {
  readonly vacs: [Vac, Vac] = [createVac(), createVac()];
  readonly table: Table = createTable();
  readonly wins: [number, number] = [0, 0];
  readonly rounds: RoundResult[] = [];
  /** What happened in the last advance, in order. */
  readonly events: MatchEvent[] = [];
  stage: Stage = 'ready';
  round = 0;
  /** Seconds since this stage began, and seconds of play used in this round. */
  since = 0;
  played = 0;
  score = 0;
  tally: Tally = { rams: 0, hardest: 0, crumbs: 0 };
  /** Who is nearer the middle, and for how many seconds it has been so. */
  leader = -1;
  ledFor = 0;
  private wasWet: [boolean, boolean] = [false, false];
  private quiet = 0;
  private lastRam = -1;

  constructor(private random: () => number) {}

  get left(): number { return Math.max(0, ROUND_SECONDS - this.played); }
  get readyFor(): number { return this.round === 0 ? READY_FIRST : READY; }
  /** How far through the match, 0 to 1. A round that ends early counts as played. */
  get progress(): number {
    if (this.stage === 'done') return 1;
    const inRound = this.stage === 'settled' ? 1 : this.played / ROUND_SECONDS;
    return Math.min(1, (this.round + inRound) / ROUNDS);
  }

  begin(): void {
    this.wins[0] = 0; this.wins[1] = 0;
    this.rounds.length = 0;
    this.score = 0;
    this.tally = { rams: 0, hardest: 0, crumbs: 0 };
    this.events.length = 0;
    this.openRound(0);
  }

  /** The player paused while charging: the charge is dropped, not fired. */
  dropCharge(): void {
    const v = this.vacs[YOU];
    v.charging = false;
    v.charge = 0;
  }

  private openRound(round: number): void {
    this.round = round;
    this.stage = 'ready';
    this.since = 0;
    this.played = 0;
    this.lastRam = -1;
    this.leader = -1;
    this.ledFor = 0;
    this.wasWet = [false, false];
    placeVac(this.vacs[0], -START_AT, 0, 0);
    placeVac(this.vacs[1], START_AT, 0, Math.PI);
    layTable(this.table, round, this.random);
    this.events.push({ kind: 'round', round });
  }

  /** Move the match on by dt. slow (0 to 1) slows the fall after a round is decided, never the round itself. */
  advance(dt: number, you: Drive, rival: Drive, slow = 1): void {
    this.events.length = 0;
    this.since += dt;
    this.quiet = Math.max(0, this.quiet - dt);
    if (this.stage === 'ready') {
      // The crumbs land while the round is announced.
      for (const pile of this.table.piles) pile.age += dt;
      if (this.since < this.readyFor) return;
      this.stage = 'live';
      this.since = 0;
      this.events.push({ kind: 'go' });
      return;
    }
    if (this.stage === 'live') { this.play(dt, you, rival); return; }
    this.coast(dt * slow);
    if (this.stage === 'settled' && this.since >= SETTLE) {
      if (this.wins[0] >= TO_WIN || this.wins[1] >= TO_WIN || this.round + 1 >= ROUNDS) {
        const winner = this.wins[0] > this.wins[1] ? YOU : RIVAL;
        this.stage = 'done';
        this.since = 0;
        if (winner === YOU) this.score += 1000;
        this.events.push({ kind: 'done', winner });
      } else this.openRound(this.round + 1);
    }
  }

  private play(dt: number, you: Drive, rival: Drive): void {
    const steps = Math.max(1, Math.ceil(dt / STEP - 0.001));
    const before = Math.ceil(this.left);
    for (let i = 0; i < steps; i += 1) {
      // The last step is cut to size, so a round is 30 seconds and not a frame more.
      const h = Math.min(dt / steps, ROUND_SECONDS - this.played);
      this.step(h, i === 0 ? you : { ...you, trim: 0 }, i === 0 ? rival : { ...rival, trim: 0 });
      this.played = this.played + h >= ROUND_SECONDS - 1e-9 ? ROUND_SECONDS : this.played + h;
      if (this.vacs[0].off || this.vacs[1].off) { this.settleFall(); return; }
      if (this.played >= ROUND_SECONDS) { this.settleTime(); return; }
    }
    const leader = fromMiddle(this.vacs[0]) < fromMiddle(this.vacs[1]) ? YOU : RIVAL;
    this.ledFor += dt;
    if (leader !== this.leader) {
      if (this.leader >= 0 && this.left <= LAST_SECONDS && this.ledFor > 0.5) this.events.push({ kind: 'lead', who: leader });
      this.leader = leader;
      this.ledFor = 0;
    }
    const now = Math.ceil(this.left);
    if (now !== before && now <= 5) this.events.push({ kind: 'tick', left: now });
  }

  private step(h: number, you: Drive, rival: Drive): void {
    const { vacs, table } = this;
    for (let who = 0; who < 2; who += 1) {
      const v = vacs[who];
      v.wet = onSpill(table, v.x, v.z);
      if (v.wet && !this.wasWet[who]) this.events.push({ kind: 'spill', who });
      this.wasWet[who] = v.wet;
      const power = v.charge;
      const release = rollVac(v, who === 0 ? you : rival, h);
      if (release === 'dash') this.events.push({ kind: 'dash', who, power });
      else if (release === 'sputter') this.events.push({ kind: 'sputter', who });
      if (power < 1 && v.charge >= 1) this.events.push({ kind: 'full', who });
      if (v.off) this.events.push({ kind: 'over', who });
    }
    const bump = collide(vacs[0], vacs[1]);
    if (bump) this.bumped(bump);
    for (let who = 0; who < 2; who += 1) {
      const v = vacs[who];
      if (v.off) continue;
      for (let p = 0; p < table.piles.length; p += 1) {
        const pile = table.piles[p];
        if (!pile.live || pile.age < 0.35 || Math.hypot(pile.x - v.x, pile.z - v.z) > 1.35) continue;
        pile.live = false;
        v.boost = BOOST_SECONDS;
        if (who === YOU) { this.tally.crumbs += 1; this.score += 10; }
        this.events.push({ kind: 'crumbs', who, pile: p, x: pile.x, z: pile.z });
      }
    }
    ageTable(table, h, this.random, (x, z) => Math.min(Math.hypot(x - vacs[0].x, z - vacs[0].z), Math.hypot(x - vacs[1].x, z - vacs[1].z)));
  }

  private bumped(bump: Bump): void {
    let points = 0;
    if (bump.rammer >= 0) {
      this.lastRam = bump.rammer;
      if (bump.rammer === YOU) {
        this.tally.rams += 1;
        this.tally.hardest = Math.max(this.tally.hardest, bump.force);
        points = Math.round(bump.force * (bump.side === 'front' && !bump.caught ? 2 : 4));
        this.score += points;
      }
    } else if (bump.force < 1.2 || this.quiet > 0) return;
    this.quiet = 0.12;
    this.events.push({ kind: 'bump', bump, points });
  }

  private settleFall(): void {
    const [a, b] = this.vacs;
    // Both over in the same instant: the one further out went first.
    const loser = a.off && b.off ? (fromMiddle(a) > fromMiddle(b) ? YOU : RIVAL) : a.off ? YOU : RIVAL;
    this.settle(loser === YOU ? RIVAL : YOU, this.vacs[loser].sinceHit < 2 ? 'push' : 'slip');
  }

  private settleTime(): void {
    const you = fromMiddle(this.vacs[0]);
    const rival = fromMiddle(this.vacs[1]);
    // Dead level goes to whoever landed the last ram.
    const winner = Math.abs(you - rival) < 1e-6 ? (this.lastRam === RIVAL ? RIVAL : YOU) : you < rival ? YOU : RIVAL;
    this.settle(winner, 'time');
  }

  private settle(winner: number, how: How): void {
    const result: RoundResult = { winner, how, left: this.left, you: fromMiddle(this.vacs[0]), rival: fromMiddle(this.vacs[1]) };
    this.wins[winner] += 1;
    this.rounds.push(result);
    if (winner === YOU) this.score += how === 'time' ? 500 : 750 + Math.round(result.left * 20);
    this.stage = 'settled';
    this.since = 0;
    for (const v of this.vacs) { v.charging = false; v.charge = 0; v.dash = 0; }
    this.events.push({ kind: 'settled', result });
  }

  /** After a round: the one that is over falls, the other brakes, stays on, and turns a lap of honour. */
  private coast(dt: number): void {
    const steps = Math.max(1, Math.ceil(dt / STEP));
    const h = dt / steps;
    const last = this.rounds[this.rounds.length - 1];
    if (last && last.how === 'time') {
      // The clock decided it: both stay exactly where they were measured, and the winner turns on the spot.
      for (const v of this.vacs) { v.vx = 0; v.vz = 0; v.stun = 0; v.dash = 0; }
      if (this.since > 0.7) this.vacs[last.winner].heading += dt * 5.5;
      return;
    }
    for (let i = 0; i < steps; i += 1) {
      for (let who = 0; who < 2; who += 1) {
        const v = this.vacs[who];
        if (v.off) { if (dropVac(v, h)) this.events.push({ kind: 'crash', who }); continue; }
        v.vx *= Math.exp(-6 * h); v.vz *= Math.exp(-6 * h);
        const out = fromMiddle(v);
        if (out > TABLE - 0.5) { const pull = (TABLE - 0.5) / out; v.x *= pull; v.z *= pull; v.vx = 0; v.vz = 0; }
        rollVac(v, STILL, h);
        if (last && last.winner === who && this.since > 0.7) v.heading += h * 5.5;
      }
      collide(this.vacs[0], this.vacs[1]);
    }
  }
}
