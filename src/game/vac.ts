// How a robot vacuum moves: rolling, charging, dashing, sliding, bumping and
// falling. Numbers only, nothing drawn. Lengths are in units of one vacuum's
// radius; x runs right across the table and z runs down it, seen from above.
export const TABLE = 7.5;
export const BODY = 1;
export const FLOOR = -6.5;
export const CHARGE_SECONDS = 0.95;
export const BOOST_SECONDS = 3.2;

const ROLL = 5;
const CHARGE_ROLL = 0.42;
const BOOST_ROLL = 1.5;
/** Crumbs make the wheels faster, so a dash that starts on them leaves faster too. */
const BOOST_DASH = 1.15;
const DASH_MIN = 6.5;
const DASH_ADD = 9.8;
const DASH_COOLDOWN = 0.6;
/** A charge let go before this much is a sputter, not a dash: a tap only stalls the motor. */
export const DASH_LEAST = 0.32;
const SPUTTER_COOLDOWN = 0.55;
const GRIP = 5.5;
const FIRM_SECONDS = 5;
const WET = 0.13;
/** How far inside the edge a firm vacuum is caught. */
const LIP = 0.3;

/** What a driver asks of a vacuum: a direction on the table (length up to 1), a small turn, and whether the charge is held. */
export interface Drive { x: number; z: number; trim: number; charge: boolean }

export interface Vac {
  x: number; z: number; vx: number; vz: number;
  /** Radians. 0 faces right along x, a quarter turn faces down along z. */
  heading: number;
  /** 0 to 1 while the charge is held. */
  charge: number;
  charging: boolean;
  /** Seconds of dash left, and how strong that dash is, 0 to 1. */
  dash: number;
  power: number;
  /** Seconds after a dash in which it still counts as a ram, if it is still going fast. */
  lunge: number;
  cooldown: number;
  /** Seconds the cliff sensors stay blind after a dash. */
  blind: number;
  /** Seconds of crumb boost left. */
  boost: number;
  /** 1 on dry wood, far less on the spill. */
  grip: number;
  wet: boolean;
  /** Seconds of being knocked about, when the wheels hardly bite. */
  stun: number;
  /** Seconds since the other one last rammed it. */
  sinceHit: number;
  /** Seconds it still stands firm after the start of a round, so that no round is lost to the first rush. */
  firm: number;
  off: boolean;
  landed: boolean;
  y: number; vy: number; tilt: number;
  /** How fast it may roll, 1 for a full-strength motor. */
  motor: number;
}

export function createVac(): Vac {
  return {
    x: 0, z: 0, vx: 0, vz: 0, heading: 0, charge: 0, charging: false, dash: 0, power: 0, lunge: 0, cooldown: 0, blind: 0, boost: 0,
    grip: 1, wet: false, stun: 0, sinceHit: 99, firm: 0, off: false, landed: false, y: 0, vy: 0, tilt: 0, motor: 1,
  };
}

export function placeVac(v: Vac, x: number, z: number, heading: number): void {
  v.x = x; v.z = z; v.vx = 0; v.vz = 0; v.heading = heading;
  v.charge = 0; v.charging = false; v.dash = 0; v.power = 0; v.lunge = 0; v.cooldown = 0; v.blind = 0; v.boost = 0;
  v.grip = 1; v.wet = false; v.stun = 0; v.sinceHit = 99; v.firm = FIRM_SECONDS; v.off = false; v.landed = false; v.y = 0; v.vy = 0; v.tilt = 0;
}

export const fromMiddle = (v: Vac): number => Math.hypot(v.x, v.z);
export const speedOf = (v: Vac): number => Math.hypot(v.vx, v.vz);

export function turnBetween(from: number, to: number): number {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

/** The speed a dash of this charge leaves with, plain or with crumbs in the motor. */
export const dashSpeed = (charge: number, boosted = false): number => (DASH_MIN + DASH_ADD * charge) * (boosted ? BOOST_DASH : 1);
const dashTime = (charge: number): number => 0.14 + 0.13 * charge;
/** About how far a dash of this charge carries on dry wood when nothing is in the way. */
export const dashReach = (charge: number, boosted = false): number => dashSpeed(charge, boosted) * (dashTime(charge) * 0.93 + 0.86 / GRIP);

/** What became of a charge let go: it launched a dash, or it sputtered for want of charge. */
export type Release = 'dash' | 'sputter' | null;

/** One small step of a vacuum on the table. Says what became of a charge let go in this step. */
export function rollVac(v: Vac, drive: Drive, dt: number): Release {
  v.cooldown = Math.max(0, v.cooldown - dt);
  v.boost = Math.max(0, v.boost - dt);
  v.stun = Math.max(0, v.stun - dt);
  v.dash = Math.max(0, v.dash - dt);
  v.lunge = Math.max(0, v.lunge - dt);
  v.blind = Math.max(0, v.blind - dt);
  v.sinceHit += dt;
  v.firm = Math.max(0, v.firm - dt);
  // The wheels dry off over a moment after the spill.
  v.grip += ((v.wet ? WET : 1) - v.grip) * Math.min(1, dt * (v.wet ? 14 : 3.5));

  const want = Math.min(1, Math.hypot(drive.x, drive.z));
  const free = v.stun <= 0 && v.dash <= 0;

  let launched: Release = null;
  if (drive.charge && free && (v.charging || v.cooldown <= 0)) {
    v.charging = true;
    v.charge = Math.min(1, v.charge + dt / CHARGE_SECONDS);
  } else if (v.charging) {
    v.charging = false;
    if (v.stun <= 0 && v.charge < DASH_LEAST) {
      v.cooldown = SPUTTER_COOLDOWN;
      launched = 'sputter';
    } else if (v.stun <= 0) {
      const speed = dashSpeed(v.charge, v.boost > 0) * (0.55 + 0.45 * v.grip);
      v.power = v.charge;
      v.dash = dashTime(v.charge);
      v.lunge = v.dash + 0.35;
      v.cooldown = DASH_COOLDOWN + v.dash;
      v.blind = v.dash + 0.4 * v.power;
      v.vx = v.vx * 0.25 + Math.cos(v.heading) * speed;
      v.vz = v.vz * 0.25 + Math.sin(v.heading) * speed;
      launched = 'dash';
    }
    v.charge = 0;
  }

  if (want > 0.12 && v.dash <= 0) {
    const rate = (v.charging ? 6.5 - 5 * v.charge : 9) * (0.4 + 0.6 * v.grip) * (v.stun > 0 ? 0.3 : 1) * dt;
    const turn = turnBetween(v.heading, Math.atan2(drive.z, drive.x));
    v.heading += Math.max(-rate, Math.min(rate, turn));
  }
  v.heading += drive.trim;

  const top = ROLL * v.motor * (v.charging ? CHARGE_ROLL : 1) * (v.boost > 0 ? BOOST_ROLL : 1) * (v.stun > 0 ? 0.3 : 1);
  let goalX = drive.x * top;
  let goalZ = drive.z * top;

  // Cliff sensors: its own wheels never take a vacuum over the edge. A dash or a shove still can, once the
  // first seconds of a round are over: until then the sensors hold through everything.
  const out = fromMiddle(v);
  if (out > TABLE - 1.25 && (v.firm > 0 || (v.blind <= 0 && v.stun <= 0))) {
    const ox = v.x / out;
    const oz = v.z / out;
    const room = Math.max(0, (TABLE - 0.4 - out) / 0.85);
    const goalOut = goalX * ox + goalZ * oz;
    if (goalOut > 0) {
      const cut = goalOut * (1 - Math.min(1, room));
      goalX -= ox * cut; goalZ -= oz * cut;
    }
    const going = v.vx * ox + v.vz * oz;
    if (going > 0) {
      const lose = going * (1 - Math.exp(-7 * v.grip * dt));
      v.vx -= ox * lose; v.vz -= oz * lose;
    }
  }

  const bite = v.dash > 0 ? 0.5 : GRIP * v.grip * (v.stun > 0 ? 0.62 : 1);
  const k = 1 - Math.exp(-bite * dt);
  v.vx += (goalX - v.vx) * k;
  v.vz += (goalZ - v.vz) * k;
  v.x += v.vx * dt;
  v.z += v.vz * dt;
  const now = fromMiddle(v);
  if (v.firm > 0 && now > TABLE - LIP) {
    // Still firm: it catches on the lip and stops there.
    const ox = v.x / now;
    const oz = v.z / now;
    v.x = ox * (TABLE - LIP); v.z = oz * (TABLE - LIP);
    const going = v.vx * ox + v.vz * oz;
    if (going > 0) { v.vx -= ox * going; v.vz -= oz * going; }
  } else if (now > TABLE) tip(v);
  return launched;
}

function tip(v: Vac): void {
  v.off = true;
  v.charging = false; v.charge = 0; v.dash = 0;
  const out = fromMiddle(v) || 1;
  const least = 2.6;
  const going = (v.vx * v.x + v.vz * v.z) / out;
  if (going < least) { v.vx += (v.x / out) * (least - going); v.vz += (v.z / out) * (least - going); }
}

/** One step of a vacuum in the air. Says whether it reached the floor in this step. */
export function dropVac(v: Vac, dt: number): boolean {
  if (v.landed) {
    const k = Math.exp(-5 * dt);
    v.vx *= k; v.vz *= k;
    v.x += v.vx * dt; v.z += v.vz * dt;
    v.tilt += (Math.PI - v.tilt) * Math.min(1, dt * 9);
    return false;
  }
  v.vy -= 20 * dt;
  v.y += v.vy * dt;
  v.x += v.vx * dt; v.z += v.vz * dt;
  v.tilt = Math.min(Math.PI * 0.9, v.tilt + dt * (1.6 + v.tilt * 4));
  if (v.y > FLOOR + 0.55) return false;
  v.y = FLOOR + 0.55;
  v.landed = true;
  return true;
}

export interface Bump {
  /** How hard, in units a second of closing speed. */
  force: number;
  x: number; z: number;
  /** 0 or 1 when that one was dashing into the other; -1 for a plain bump. */
  rammer: number;
  /** Where the harder-hit one was struck. */
  side: 'front' | 'side' | 'back';
  /** The struck one was winding up a charge of its own, and flew further for it. */
  caught: boolean;
}

/** Winding up lifts the wheels: the longer the charge, the further a hit throws it. */
const OPEN = 0.5;
/** Just hit, it digs in for a moment: a second hit straight after the first does less, so no one is juggled off the table. */
const BRACE_SECONDS = 1.4;
const BRACED = 0.52;
const planted = (v: Vac): number => (v.sinceHit < BRACE_SECONDS || v.firm > 0 ? BRACED : 1) * (1 + (v.charging ? OPEN * v.charge : 0));

const guard = (v: Vac, nx: number, nz: number): number => Math.cos(v.heading) * nx + Math.sin(v.heading) * nz;

/** Faster than wheels alone can go, and out of a dash. */
const ramming = (v: Vac): boolean => v.dash > 0 || (v.lunge > 0 && speedOf(v) > ROLL * 1.25);

/** Two vacuums that touch push each other apart. A dash hits harder, a bumper in the way takes some of it. */
export function collide(a: Vac, b: Vac): Bump | null {
  if (a.off || b.off) return null;
  let nx = b.x - a.x;
  let nz = b.z - a.z;
  const gap = Math.hypot(nx, nz);
  if (gap >= BODY * 2) return null;
  if (gap < 0.0001) { nx = 1; nz = 0; } else { nx /= gap; nz /= gap; }
  const overlap = (BODY * 2 - gap) / 2;
  a.x -= nx * overlap; a.z -= nz * overlap;
  b.x += nx * overlap; b.z += nz * overlap;

  const closing = (a.vx - b.vx) * nx + (a.vz - b.vz) * nz;
  if (closing <= 0) return null;
  const aDash = ramming(a);
  const bDash = ramming(b);
  const aForce = aDash ? 1.1 + 0.36 * a.power : 1;
  const bForce = bDash ? 1.1 + 0.36 * b.power : 1;
  // 1 when its bumper faces the other one, -1 when its back does.
  const aFront = guard(a, nx, nz);
  const bFront = guard(b, -nx, -nz);
  const take = (front: number): number => (front > 0.65 ? 0.78 : front < -0.35 ? 1.28 : 1.08);
  let onB = closing * 0.56 * (aForce / bForce) * take(bFront) * (aDash ? planted(b) : 1);
  let onA = closing * 0.56 * (bForce / aForce) * take(aFront) * (bDash ? planted(a) : 1);
  const total = onA + onB;
  // What a braced one does not take, the one that rammed it takes back.
  if (total < closing * 1.06) { const rest = closing * 1.06 - total; if (aDash && !bDash) onA += rest; else if (bDash && !aDash) onB += rest; else { onA += rest / 2; onB += rest / 2; } }
  a.vx -= nx * onA; a.vz -= nz * onA;
  b.vx += nx * onB; b.vz += nz * onB;

  const rammer = aDash && (!bDash || a.power >= b.power) ? 0 : bDash ? 1 : -1;
  const struck = rammer === 1 ? aFront : bFront;
  const caught = rammer >= 0 && (rammer === 0 ? b : a).charge > 0.25;
  if (rammer >= 0) {
    // The one that rammed gives up its dash and brakes, so a good hit does not carry it over as well.
    const from = rammer === 0 ? a : b;
    const to = rammer === 0 ? b : a;
    from.dash = 0;
    from.lunge = 0;
    from.blind = 0;
    from.vx *= 0.55; from.vz *= 0.55;
    to.dash = 0;
    to.lunge = 0;
    to.stun = Math.max(to.stun, 0.22 + Math.min(0.4, closing * 0.026));
    to.charging = false; to.charge = 0;
    to.sinceHit = 0;
  }
  return {
    force: closing, rammer, x: a.x + nx * BODY, z: a.z + nz * BODY,
    caught,
    side: struck > 0.65 ? 'front' : struck < -0.35 ? 'back' : 'side',
  };
}
