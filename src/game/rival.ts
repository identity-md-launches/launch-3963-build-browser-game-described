// The computer's driver. It plays by the player's rules: it sees where things
// are, with a delay, and asks its vacuum to roll, turn, charge and let go.
import { onSpill, type Table } from './table';
import { DASH_LEAST, TABLE, dashReach, fromMiddle, speedOf, turnBetween, type Drive, type Vac } from './vac';

export type Level = 'easy' | 'medium' | 'hard';

interface Skill {
  /** Seconds between looks at the table. */
  react: number;
  /** How far off its aim can be, in radians. */
  wobble: number;
  /** Chance of getting out of the way of a charge it sees coming. */
  dodge: number;
  /** Seconds before its first attack of a round. */
  opening: number;
  /** Seconds it waits between attacks. */
  rest: number;
  least: number;
  most: number;
  /** Chance it rams even where a miss would carry it over the edge. */
  reckless: number;
  /** Chance, at each look, that it goes for a player who has just dashed and cannot dash again yet. */
  punish: number;
  motor: number;
}

const SKILLS: Record<Level, Skill> = {
  easy: { react: 0.4, wobble: 0.28, dodge: 0.2, opening: 2.4, rest: 1.7, least: 0.3, most: 0.7, reckless: 0.3, punish: 0, motor: 0.84 },
  medium: { react: 0.24, wobble: 0.19, dodge: 0.55, opening: 1.4, rest: 1.25, least: 0.4, most: 0.85, reckless: 0.2, punish: 0.12, motor: 0.92 },
  hard: { react: 0.1, wobble: 0.05, dodge: 0.9, opening: 0.2, rest: 0.3, least: 0.5, most: 1, reckless: 0.12, punish: 0.6, motor: 1 },
};

type Mode = 'roam' | 'wind' | 'evade';

export class Rival {
  private skill: Skill = SKILLS.easy;
  private mode: Mode = 'roam';
  private look = 0;
  private rest = 1;
  private hold = 0;
  private goal = 0.5;
  private aimError = 0;
  private toX = 0;
  private toZ = 0;
  private drive: Drive = { x: 0, z: 0, trim: 0, charge: false };

  constructor(private random: () => number) {}

  begin(level: Level, me: Vac): void {
    this.skill = SKILLS[level];
    me.motor = this.skill.motor;
    this.mode = 'roam';
    this.look = 0;
    this.hold = 0;
    this.rest = this.skill.opening * (0.8 + this.random() * 0.5);
  }

  /** left is the seconds left in the round. The same Drive object comes back each time. */
  steer(dt: number, me: Vac, foe: Vac, table: Table, left: number): Drive {
    this.look -= dt;
    this.rest -= dt;
    this.hold -= dt;
    // The other one is sliding about on the spill: this is the moment to strike.
    if (foe.wet) this.rest -= dt;
    if (this.look <= 0) {
      this.look = this.skill.react * (0.7 + this.random() * 0.6);
      this.think(me, foe, table, left);
    }
    const drive = this.drive;
    drive.charge = false;
    if (this.mode === 'wind') {
      const lead = Math.min(0.4, Math.hypot(foe.x - me.x, foe.z - me.z) / 26);
      const aim = Math.atan2(foe.z + foe.vz * lead - me.z, foe.x + foe.vx * lead - me.x) + this.aimError;
      drive.x = Math.cos(aim); drive.z = Math.sin(aim);
      const ready = me.charge >= this.goal && Math.abs(turnBetween(me.heading, aim)) < 0.14;
      if (me.stun > 0 || foe.off || this.hold <= 0 || ready) {
        this.mode = 'roam';
        this.rest = this.skill.rest * (0.6 + this.random() * 0.8);
      } else drive.charge = true;
      return drive;
    }
    const dx = this.toX - me.x;
    const dz = this.toZ - me.z;
    const far = Math.hypot(dx, dz);
    const pace = Math.min(1, far / 0.8);
    drive.x = far > 0.05 ? (dx / far) * pace : 0;
    drive.z = far > 0.05 ? (dz / far) * pace : 0;
    return drive;
  }

  private go(x: number, z: number): void {
    const r = Math.hypot(x, z);
    const keep = TABLE - 1.4;
    const cut = r > keep ? keep / r : 1;
    this.toX = x * cut;
    this.toZ = z * cut;
  }

  private think(me: Vac, foe: Vac, table: Table, left: number): void {
    const { skill, random } = this;
    if (foe.off) { this.mode = 'roam'; this.go(0, 0); return; }
    const apart = Math.hypot(foe.x - me.x, foe.z - me.z);
    const mine = fromMiddle(me);
    const theirs = fromMiddle(foe);

    // How far off me the other one's charge is pointed, or far off when there is none to fear.
    const threat = foe.charging && foe.charge > 0.25 ? Math.abs(turnBetween(foe.heading, Math.atan2(me.z - foe.z, me.x - foe.x))) : 9;

    if (this.mode === 'wind') {
      // It is about to be rammed: let go now, and get there first.
      if (threat < 0.5 && apart < 5 && me.charge > DASH_LEAST && random() < skill.dodge) this.goal = Math.min(this.goal, me.charge);
      // Give up a charge the edge has made foolish.
      if (mine > TABLE - 1 && foe.x * me.x + foe.z * me.z > mine * mine) { this.mode = 'evade'; this.hold = 0.4; this.go(0, 0); }
      return;
    }
    if (this.mode === 'evade' && this.hold > 0) return;
    this.mode = 'roam';

    // Stung: it does not wait long to answer a hit.
    if (me.sinceHit < 0.8) this.rest = Math.min(this.rest, skill.rest * 0.45);
    if (foe.cooldown > 0.25 && apart < 4.5 && random() < skill.punish) this.rest = 0;

    // A charge is coming this way: step aside, to the side nearer the middle. Out near the rim it takes no chances.
    const wary = Math.min(0.95, skill.dodge + (mine > 2.8 ? 0.4 : 0));
    if (threat < 0.4 && apart < 6.5 && random() < wary) {
      if (apart < 4.4 && foe.charge < 0.6 && me.cooldown <= 0 && this.rest < this.skill.rest * 0.7) {
        // Close enough to beat it to the punch: a short jab knocks the charge out of it.
        this.mode = 'wind';
        this.goal = DASH_LEAST + 0.02 + random() * 0.12;
        this.hold = 0.8;
        this.aimError = (random() - 0.5) * skill.wobble;
        return;
      }
      const px = -(me.z - foe.z) / apart;
      const pz = (me.x - foe.x) / apart;
      const s = Math.hypot(me.x + px, me.z + pz) < Math.hypot(me.x - px, me.z - pz) ? 1 : -1;
      this.mode = 'evade';
      this.hold = 0.4 + random() * 0.25;
      this.go(me.x + px * s * 3, me.z + pz * s * 3);
      return;
    }
    if (mine > TABLE - 1.7) { this.go(me.x * 0.2, me.z * 0.2); if (random() < 0.7) return; }

    // Ram, if a miss would leave it on the table, or it feels lucky.
    if (this.rest <= 0 && me.cooldown <= 0 && me.stun <= 0 && apart < 6.8 && !(me.wet && random() < 0.6) && !(threat < 0.5 && apart < 4 && random() < 0.75)) {
      let goal = Math.min(1, Math.max(skill.least, (apart - 1.2) / 7) + random() * (skill.most - skill.least));
      const ax = (foe.x - me.x) / apart;
      const az = (foe.z - me.z) / apart;
      const safe = (): boolean => Math.hypot(me.x + ax * dashReach(goal, me.boost > 0), me.z + az * dashReach(goal, me.boost > 0)) < TABLE - 0.35;
      while (!safe() && goal > skill.least && dashReach(goal - 0.1) > apart - 1.4) goal -= 0.1;
      if (safe() || random() < skill.reckless || (theirs > TABLE - 2.6 && apart < 3.6 && random() < 0.5)) {
        this.mode = 'wind';
        this.goal = goal;
        this.hold = 1.5;
        this.aimError = (random() - 0.5) * 2 * skill.wobble;
        return;
      }
    }

    // Behind on distance with little time left: take the middle.
    if (left < 9 && mine > theirs - 0.2) { this.go(0, 0); return; }

    // Crumbs on the way are worth having.
    if (me.boost <= 0.4) {
      const near = table.piles.filter((pile) => pile.live && Math.hypot(pile.x - me.x, pile.z - me.z) < Math.min(4.2, apart + 0.5))
        .sort((p, q) => Math.hypot(p.x - me.x, p.z - me.z) - Math.hypot(q.x - me.x, q.z - me.z))[0];
      if (near) { this.go(near.x, near.z); return; }
    }

    // Otherwise stand on the inside, so that a hit sends the other one outward.
    const stand = theirs > 0.4 ? Math.max(0, theirs - 3) / theirs : 0;
    let x = foe.x * stand + (random() - 0.5) * 1.6;
    let z = foe.z * stand + (random() - 0.5) * 1.6;
    if (onSpill(table, x, z)) { x -= table.spill.x * 0.6; z -= table.spill.z * 0.6; }
    if (theirs < 1.6 && apart < 3.4 && speedOf(foe) < 3) { x = me.x + (me.z - foe.z) * 0.6; z = me.z - (me.x - foe.x) * 0.6; }
    this.go(x, z);
  }
}
