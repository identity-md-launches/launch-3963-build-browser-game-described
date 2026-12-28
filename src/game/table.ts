// What lies on the table and changes how a vacuum rolls: crumbs, which give a
// burst of speed, and the spilled drink, which gives no grip.
import { TABLE } from './vac';

export interface Pile { x: number; z: number; live: boolean; age: number }

/** The spill is a blob: its reach from (x, z) in SPILL_POINTS directions. What is drawn is exactly what is slippery. */
export interface Spill { x: number; z: number; reach: number[] }

export const PILES = 3;
export const SPILL_POINTS = 48;
/** How a round is laid: the size of the spill, how far from the middle it lies, and the seconds between fresh piles of crumbs. */
interface Setting { spill: number; away: number; crumbs: number }
// Each round has more on the table than the one before. In the last the spill reaches for the middle.
const SETTINGS: Setting[] = [{ spill: 0.88, away: 3.9, crumbs: 5 }, { spill: 1.14, away: 3.7, crumbs: 4.2 }, { spill: 1.32, away: 2.9, crumbs: 3.4 }];

export interface Table { piles: Pile[]; spill: Spill; nextPile: number; every: number }

export function createTable(): Table {
  const piles: Pile[] = [];
  for (let i = 0; i < PILES; i += 1) piles.push({ x: 0, z: 0, live: false, age: 0 });
  return { piles, spill: { x: 0, z: 0, reach: new Array<number>(SPILL_POINTS).fill(1.5) }, nextPile: SETTINGS[0].crumbs, every: SETTINGS[0].crumbs };
}

/** Lay the table for a round. Neither vacuum starts nearer to anything than the other. */
export function layTable(table: Table, round: number, random: () => number): void {
  const setting = SETTINGS[Math.min(round, SETTINGS.length - 1)];
  // The spill lies above or below the line the two start on, and changes side each round.
  const side = round % 2 === 0 ? 1 : -1;
  const angle = side * (Math.PI / 2) + (random() - 0.5) * 0.7;
  const away = setting.away + (random() - 0.5) * 0.5;
  table.spill.x = Math.cos(angle) * away;
  table.spill.z = Math.sin(angle) * away;
  const a = random() * 6.28;
  const b = random() * 6.28;
  const c = random() * 6.28;
  for (let i = 0; i < SPILL_POINTS; i += 1) {
    const t = (i / SPILL_POINTS) * Math.PI * 2;
    table.spill.reach[i] = setting.spill * (1.62 + 0.3 * Math.sin(2 * t + a) + 0.2 * Math.sin(3 * t + b) + 0.1 * Math.sin(5 * t + c));
  }
  table.piles.forEach((pile) => { pile.live = false; });
  const lean = (random() - 0.5) * 0.5;
  drop(table.piles[0], Math.cos(-side * (Math.PI / 2) + lean) * 4.4, Math.sin(-side * (Math.PI / 2) + lean) * 4.4);
  // One in the very middle, as far from one as from the other, to open the round with a clash.
  drop(table.piles[1], 0, 0);
  table.every = setting.crumbs;
  table.nextPile = table.every;
}

function drop(pile: Pile, x: number, z: number): void {
  pile.x = x; pile.z = z; pile.live = true; pile.age = 0;
}

export function onSpill(table: Table, x: number, z: number): boolean {
  const dx = x - table.spill.x;
  const dz = z - table.spill.z;
  const at = ((Math.atan2(dz, dx) / (Math.PI * 2) + 1) % 1) * SPILL_POINTS;
  const i = Math.floor(at) % SPILL_POINTS;
  const j = (i + 1) % SPILL_POINTS;
  const f = at - Math.floor(at);
  return Math.hypot(dx, dz) < table.spill.reach[i] * (1 - f) + table.spill.reach[j] * f + 0.2;
}

/** Time passes on the table: a fresh pile falls every few seconds, clear of both vacuums. */
export function ageTable(table: Table, dt: number, random: () => number, clear: (x: number, z: number) => number): boolean {
  for (const pile of table.piles) pile.age += dt;
  table.nextPile -= dt;
  if (table.nextPile > 0) return false;
  table.nextPile = table.every;
  const spare = table.piles.find((pile) => !pile.live);
  if (!spare) return false;
  for (let attempt = 0; attempt < 12; attempt += 1) {
    const a = random() * Math.PI * 2;
    const r = 1.2 + random() * (TABLE - 2.6);
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (clear(x, z) < 2.4 || [-0.8, 0, 0.8].some((d) => onSpill(table, x + d, z) || onSpill(table, x, z + d))) continue;
    if (table.piles.some((pile) => pile.live && Math.hypot(pile.x - x, pile.z - z) < 2.5)) continue;
    drop(spare, x, z);
    return true;
  }
  return false;
}
