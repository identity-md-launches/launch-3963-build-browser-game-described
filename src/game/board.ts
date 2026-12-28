// What the game writes over the view on the kit's HUD canvas: the scoreboard
// with the clock, the round cards, name tags, and the lines that measure who is
// nearer the middle. Everything is placed from kit.hud.layout(), every frame.
import * as THREE from 'three';
import type { HudLayout, Rect } from '../platform/kit/types';
import { LAST_SECONDS, RIVAL, ROUND_SECONDS, TO_WIN, YOU, type Match, type RoundResult } from './match';
import { fromMiddle } from './vac';

export const INK = '#fff6e6';
export const SURFACE = '#1d1512';
export const ACCENT = '#ffcf56';
const PLATE = 'rgba(29, 21, 18, 0.86)';
export const YOURS = '#4fe0ca';
export const GRITS = '#ff8a70';
const FACE = "Rubik, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";
// The whole scale: label, line, clock, card.
const LABEL = `700 14px ${FACE}`;
const LINE = `600 16px ${FACE}`;
const CLOCK = `800 28px ${FACE}`;
const CARD = `800 40px ${FACE}`;
const GAP = 12;

const spot = new THREE.Vector3();

export interface Rooms { board: Rect; table: Rect }

/** A few words over the spot where something just happened. There is one at a time. */
export interface Callout { text: string; color: string; x: number; z: number; age: number }
export const CALLOUT_SECONDS = 1;

const box = (left: number, top: number, right: number, bottom: number): Rect => ({ left, top, right, bottom });

/** Where the scoreboard goes, and what that leaves for the table. */
export function rooms(layout: HudLayout): Rooms {
  const { width: w, height: h, inset, objective, pause, counters, free, shape } = layout;
  const boardWide = shape === 'wide' ? 300 : 206;
  const boardTall = 48;
  const from = (objective ? objective.right : inset.left) + GAP;
  // On a phone on its side the score stands in the top row as well.
  const right = counters && counters.bottom < h / 2 ? counters.left : pause ? pause.left : w - inset.right;
  const to = right - GAP;
  // In the top row, between the objective and the pause button; under them where that is too narrow.
  const inRow = to - from >= boardWide;
  const middle = Math.min(to - boardWide / 2, Math.max(from + boardWide / 2, w / 2));
  const x = inRow ? middle : w / 2;
  const y = inRow ? inset.top + (shape === 'wide' ? 14 : 8) : free.top + 8;
  const board = box(x - boardWide / 2, y, x + boardWide / 2, y + boardTall);
  const top = board.bottom + 30;
  const table = shape === 'upright'
    ? box(inset.left + 8, top, w - inset.right - 8, Math.max(top + 120, free.bottom - 8))
    : shape === 'short'
      ? box((layout.meters ? layout.meters.right : inset.left) + 8, top - 6, (layout.actions ? layout.actions.left : w - inset.right) - 8, h - inset.bottom - 8)
      : box(inset.left + 24, top, w - inset.right - 24, h - inset.bottom - 22);
  return { board, table };
}

/** Behind the kit's title and end screens the table stands clear of the card: beside it, or on an upright phone above it. */
export function menuRoom(layout: HudLayout, title: boolean): Rect {
  const { width: w, height: h, inset } = layout;
  // The end card has a few lines more than the title card.
  const above = (h - (title ? 486 : 580)) / 2;
  if (layout.shape === 'upright' && above > 96) return box(12, inset.top + 10, w - 12, above - 8);
  if (layout.shape === 'upright' || w < 900) return w > h ? box(w * 0.5, 12, w - 12, h - 12) : box(8, h * 0.04, w - 8, h * 0.96);
  return box(Math.max(w * 0.46, 600), 40, w - 40, h - 40);
}

const screenAt = (camera: THREE.PerspectiveCamera, w: number, h: number, x: number, y: number, z: number): [number, number] => {
  spot.set(x, y, z).project(camera);
  return [(spot.x * 0.5 + 0.5) * w, (0.5 - spot.y * 0.5) * h];
};

/** What this frame has already written on. Later words look for room beside it, or stay away. */
const taken: Rect[] = [];
const roomFor = (left: number, top: number, wide: number, tall: number): boolean =>
  taken.every((r) => left + wide <= r.left || left >= r.right || top + tall <= r.top || top >= r.bottom);

function plate(c: CanvasRenderingContext2D, left: number, top: number, wide: number, tall: number, radius: number): void {
  taken.push(box(left, top, left + wide, top + tall));
  c.fillStyle = PLATE;
  c.beginPath();
  c.roundRect(left, top, wide, tall, radius);
  c.fill();
}

/** The dark side of a menu, so its words stand on something. */
export function drawMenuShade(canvas: HTMLCanvasElement, layout: HudLayout): void {
  const c = canvas.getContext('2d');
  if (!c) return;
  const w = canvas.width;
  const h = canvas.height;
  c.clearRect(0, 0, w, h);
  if (w < 900 && h > w) {
    c.fillStyle = 'rgba(29, 21, 18, 0.14)';
    c.fillRect(0, 0, w, h);
    return;
  }
  const edge = menuRoom(layout, true).left;
  const shade = c.createLinearGradient(0, 0, Math.min(w, edge * 1.35), 0);
  shade.addColorStop(0, 'rgba(29, 21, 18, 0.42)');
  shade.addColorStop(0.6, 'rgba(29, 21, 18, 0.24)');
  shade.addColorStop(1, 'rgba(29, 21, 18, 0)');
  c.fillStyle = shade;
  c.fillRect(0, 0, w, h);
}

/** Both distances of a round decided on time, with as many decimals as it takes to tell them apart, up to three. */
export function distances(result: RoundResult): [string, string] {
  for (let places = 1; ; places += 1) {
    const you = result.you.toFixed(places);
    const rival = result.rival.toFixed(places);
    if (you !== rival || places >= 3) return [you, rival];
  }
}

export function describe(result: RoundResult): string {
  if (result.how === 'time') {
    const [you, rival] = distances(result);
    if (you === rival) return `Level at ${you} from the middle: the tie goes to ${result.winner === YOU ? 'you' : 'Grit'}`;
    return result.you < result.rival ? `Nearer the middle: ${you} to ${rival}` : `Nearer the middle: ${rival} to ${you}`;
  }
  if (result.winner === YOU) return result.how === 'push' ? 'You knocked Grit off the table' : 'Grit went over the edge';
  return result.how === 'push' ? 'Grit knocked you off the table' : 'You went over the edge';
}

export function drawBoard(canvas: HTMLCanvasElement, place: Rooms, match: Match, camera: THREE.PerspectiveCamera, callout: Callout | null, tip: Rect | null, still: boolean): void {
  const c = canvas.getContext('2d');
  if (!c) return;
  const w = canvas.width;
  const h = canvas.height;
  c.clearRect(0, 0, w, h);
  c.textBaseline = 'middle';
  taken.length = 0;
  if (tip) taken.push(tip);
  const { board, table } = place;
  const cx = (board.left + board.right) / 2;
  const cy = (board.top + board.bottom) / 2 + 1;
  const [you, rival] = match.vacs;
  const result = match.rounds[match.rounds.length - 1];

  // ---- the clock and the rounds won --------------------------------------------
  plate(c, board.left, board.top, board.right - board.left, board.bottom - board.top, 12);
  const left = match.stage === 'ready' ? ROUND_SECONDS : match.left;
  const late = match.stage === 'live' && left <= LAST_SECONDS;
  c.font = CLOCK;
  c.textAlign = 'center';
  c.fillStyle = late ? ACCENT : INK;
  // Each of the last ten seconds gives the clock a beat.
  const beat = late && !still ? Math.max(0, 1 - (Math.ceil(left) - left) / 0.22) : 0;
  c.save();
  c.translate(cx, cy);
  c.scale(1 + beat * 0.16, 1 + beat * 0.16);
  c.fillText(left > 9.95 ? String(Math.ceil(left)) : left.toFixed(1), 0, 0);
  c.restore();
  c.font = LABEL;
  const names: Array<[string, number, string, number]> = [['You', -1, YOURS, match.wins[YOU]], ['Grit', 1, GRITS, match.wins[RIVAL]]];
  for (const [name, side, color, won] of names) {
    const edge = side < 0 ? board.left + 14 : board.right - 14;
    c.textAlign = side < 0 ? 'left' : 'right';
    c.fillStyle = color;
    c.fillText(name, edge, cy - 9);
    for (let i = 0; i < TO_WIN; i += 1) {
      // The round just won lands on the board.
      const fresh = match.stage === 'settled' && !!result && i === won - 1 && (result.winner === YOU) === (side < 0);
      const pop = fresh && !still ? Math.max(0, 1 - match.since / 0.4) * 2.5 : 0;
      c.beginPath();
      c.arc(edge - side * (5 + i * 16), cy + 10, 5 + pop, 0, Math.PI * 2);
      if (i < won) c.fill();
      else { c.strokeStyle = color; c.lineWidth = 1.5; c.stroke(); }
    }
  }

  // Who would win if the clock ran out now.
  if (match.stage === 'live') {
    const yours = fromMiddle(you) < fromMiddle(rival);
    const text = yours ? 'You are nearer the middle' : 'Grit is nearer the middle';
    c.font = LABEL;
    c.textAlign = 'center';
    const wide = c.measureText(text).width + 20;
    plate(c, cx - wide / 2, board.bottom + 4, wide, 22, 11);
    // It lights up for a moment when the lead changes hands.
    const fresh = still ? 0 : Math.max(0, 1 - match.ledFor / 0.5);
    if (fresh > 0) {
      c.globalAlpha = fresh * 0.35;
      c.fillStyle = yours ? YOURS : GRITS;
      c.beginPath();
      c.roundRect(cx - wide / 2, board.bottom + 4, wide, 22, 11);
      c.fill();
      c.globalAlpha = 1;
    }
    // On its own colour the line would be hard to read, so it is written in ink until the light has gone.
    c.fillStyle = fresh > 0.15 ? INK : yours ? YOURS : GRITS;
    c.fillText(text, cx, board.bottom + 16);
  }

  // ---- over the table ------------------------------------------------------------
  if (match.stage === 'settled' && result && result.how === 'time') {
    const [mx, my] = screenAt(camera, w, h, 0, 0, 0);
    const reach: Array<[number, number, string, number]> = [[you.x, you.z, YOURS, result.you], [rival.x, rival.z, GRITS, result.rival]];
    // The longer line first, so that the shorter one shows where they run together.
    reach.sort((p, q) => q[3] - p[3]);
    const grown = Math.min(1, match.since / 0.5);
    c.lineWidth = 4;
    c.lineCap = 'round';
    for (const [x, z, color, distance] of reach) {
      const [px, py] = screenAt(camera, w, h, x, 0.8, z);
      const tx = mx + (px - mx) * grown;
      const ty = my + (py - my) * grown;
      c.strokeStyle = SURFACE; c.lineWidth = 8;
      c.beginPath(); c.moveTo(mx, my); c.lineTo(tx, ty); c.stroke();
      c.strokeStyle = color; c.lineWidth = 4;
      c.beginPath(); c.moveTo(mx, my); c.lineTo(tx, ty); c.stroke();
    }
  }

  drawCard(c, board, table, match, result, (z) => screenAt(camera, w, h, 0, 0.3, z)[1]);

  // ---- words beside the vacuums, wherever the card leaves room ----------------------
  c.textAlign = 'center';
  if (match.stage === 'settled' && result && result.how === 'time' && match.since >= 0.5) {
    const [yourDistance, gritsDistance] = distances(result);
    const figures: Array<[number, number, string, string]> = [[you.x, you.z, YOURS, yourDistance], [rival.x, rival.z, GRITS, gritsDistance]];
    c.font = LINE;
    for (const [x, z, color, distance] of figures) {
      const [px, py] = screenAt(camera, w, h, x, 0.6, z - 1.4);
      const half = Math.max(22, c.measureText(distance).width / 2 + 10);
      const y = roomFor(px - half, py - 13, half * 2, 26) ? py : py - 30;
      if (!roomFor(px - half, y - 13, half * 2, 26)) continue;
      plate(c, px - half, y - 13, half * 2, 26, 13);
      c.fillStyle = color;
      c.fillText(distance, px, y + 1);
    }
  }
  if (match.stage === 'live' && callout) {
    c.font = LINE;
    const wide = c.measureText(callout.text).width + 24;
    const px = screenAt(camera, w, h, callout.x, 0.6, callout.z)[0];
    const x = Math.max(table.left + wide / 2, Math.min(table.right - wide / 2, px));
    // Above the two of them if they are both there, or under them where that is taken or outside the table's room.
    const near = [you, rival].filter((v) => Math.hypot(v.x - callout.x, v.z - callout.z) < 3).map((v) => v.z);
    const over = screenAt(camera, w, h, callout.x, 0.6, Math.min(callout.z, ...near) - 1.2)[1] - 16;
    const under = screenAt(camera, w, h, callout.x, 0, Math.max(callout.z, ...near) + 1.2)[1] + 18;
    const rise = still ? 0 : (1 - Math.pow(1 - callout.age / CALLOUT_SECONDS, 3)) * 14;
    const y = [over - rise, under].find((at) => at - 14 > table.top && at + 14 < h - 8 && roomFor(x - wide / 2, at - 14, wide, 28));
    if (y !== undefined) {
      c.globalAlpha = Math.min(1, (CALLOUT_SECONDS - callout.age) * 5);
      plate(c, x - wide / 2, y - 14, wide, 28, 14);
      c.fillStyle = callout.color;
      c.fillText(callout.text, x, y + 1);
      c.globalAlpha = 1;
    }
  } else if (match.stage === 'ready' || (match.stage === 'live' && match.played < 2.5)) {
    c.font = LABEL;
    const tags: Array<[string, number, number, string]> = [['You', you.x, you.z, YOURS], ['Grit', rival.x, rival.z, GRITS]];
    for (const [name, x, z, color] of tags) {
      const [px, py] = screenAt(camera, w, h, x, 0.6, z - 1.35);
      const wide = c.measureText(name).width + 18;
      if (!roomFor(px - wide / 2, py - 12, wide, 24)) continue;
      plate(c, px - wide / 2, py - 12, wide, 24, 12);
      c.fillStyle = color;
      c.fillText(name, px, py + 1);
    }
  }
}

/** The card that opens and closes a round. */
function drawCard(c: CanvasRenderingContext2D, board: Rect, table: Rect, match: Match, result: RoundResult | undefined, rowOf: (z: number) => number): void {
  let head = '';
  let line = '';
  let color = INK;
  if (match.stage === 'ready') {
    head = `Round ${match.round + 1} of 3`;
    line = match.round === 0 ? 'First to two rounds wins' : match.wins[YOU] === match.wins[RIVAL] ? 'This one decides it' : match.wins[YOU] > 0 ? 'Win this and the table is yours' : 'Lose this and the table is lost';
  } else if (match.stage === 'live' && match.played < 0.7) {
    head = 'Go!';
    color = ACCENT;
  } else if (match.stage === 'settled' && result) {
    head = result.winner === YOU ? 'Your round' : "Grit's round";
    line = describe(result);
    color = result.winner === YOU ? YOURS : GRITS;
  }
  if (!head) return;
  const mid = (table.left + table.right) / 2;
  // On a small phone the card is set smaller, so that both vacuums stay in sight.
  const small = table.right - table.left < 340;
  const font = small ? CLOCK : CARD;
  const tall = line ? (small ? 74 : 92) : small ? 48 : 64;
  c.textAlign = 'center';
  c.font = font;
  let wide = c.measureText(head).width;
  if (line) { c.font = LINE; wide = Math.max(wide, c.measureText(line).width); }
  // It keeps to the half of the table where the round was not decided, and clear of the one it is about.
  const winner = match.stage === 'settled' && result ? match.vacs[result.winner] : null;
  const height = table.bottom - table.top;
  const highest = board.bottom + 6;
  let y = table.top + height * 0.2 - 34;
  if (winner && winner.z < 0.4) y = Math.max(table.top + height * 0.66 - 34, rowOf(winner.z + 1.1) + 8);
  else if (match.stage !== 'live') y = Math.min(y, rowOf((winner ? winner.z : 0) - 1.7) - 8 - tall);
  y = Math.max(highest, Math.min(y, table.bottom + 8 - tall));
  plate(c, mid - wide / 2 - 24, y, wide + 48, tall, 14);
  c.font = font;
  c.fillStyle = color;
  c.fillText(head, mid, y + (small ? 25 : 34));
  if (line) { c.font = LINE; c.fillStyle = INK; c.fillText(line, mid, y + (small ? 53 : 70)); }
}
