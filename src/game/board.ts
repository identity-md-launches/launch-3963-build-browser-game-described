// What the game writes over the view on the kit's HUD canvas: the scoreboard
// with the clock, the round cards, name tags, and the lines that measure who is
// nearer the middle. Everything is placed from kit.hud.layout(), every frame.
import * as THREE from 'three';
import type { HudLayout, Rect } from '../platform/kit/types';
import { RIVAL, ROUND_SECONDS, TO_WIN, YOU, type Match, type RoundResult } from './match';
import { fromMiddle } from './vac';

export const INK = '#fff6e6';
export const SURFACE = '#1d1512';
export const ACCENT = '#ffcf56';
const PLATE = 'rgba(29, 21, 18, 0.86)';
const YOURS = '#4fe0ca';
const GRITS = '#ff8a70';
const FACE = "Rubik, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";
// The whole scale: label, line, clock, card.
const LABEL = `700 14px ${FACE}`;
const LINE = `600 16px ${FACE}`;
const CLOCK = `800 28px ${FACE}`;
const CARD = `800 40px ${FACE}`;
const GAP = 12;

const spot = new THREE.Vector3();

export interface Rooms { board: Rect; table: Rect }

const box = (left: number, top: number, right: number, bottom: number): Rect => ({ left, top, right, bottom });

/** Where the scoreboard goes, and what that leaves for the table. */
export function rooms(layout: HudLayout): Rooms {
  const { width: w, height: h, inset, objective, pause, free, shape } = layout;
  const boardWide = shape === 'wide' ? 300 : 206;
  const boardTall = 48;
  const from = (objective ? objective.right : inset.left) + GAP;
  const to = (pause ? pause.left : w - inset.right) - GAP;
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

function plate(c: CanvasRenderingContext2D, left: number, top: number, wide: number, tall: number, radius: number): void {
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

export function describe(result: RoundResult): string {
  if (result.how === 'time') return `Nearer the middle: ${Math.min(result.you, result.rival).toFixed(1)} to ${Math.max(result.you, result.rival).toFixed(1)}`;
  if (result.winner === YOU) return result.how === 'push' ? 'You knocked Grit off the table' : 'Grit went over the edge';
  return result.how === 'push' ? 'Grit knocked you off the table' : 'You went over the edge';
}

export function drawBoard(canvas: HTMLCanvasElement, place: Rooms, match: Match, camera: THREE.PerspectiveCamera): void {
  const c = canvas.getContext('2d');
  if (!c) return;
  const w = canvas.width;
  const h = canvas.height;
  c.clearRect(0, 0, w, h);
  c.textBaseline = 'middle';
  const { board, table } = place;
  const cx = (board.left + board.right) / 2;
  const cy = (board.top + board.bottom) / 2 + 1;
  const [you, rival] = match.vacs;
  const result = match.rounds[match.rounds.length - 1];

  // ---- the clock and the rounds won --------------------------------------------
  plate(c, board.left, board.top, board.right - board.left, board.bottom - board.top, 12);
  const left = match.stage === 'ready' ? ROUND_SECONDS : match.left;
  const late = match.stage === 'live' && left <= 10;
  c.font = CLOCK;
  c.textAlign = 'center';
  c.fillStyle = late ? ACCENT : INK;
  c.fillText(left > 9.95 ? String(Math.ceil(left)) : left.toFixed(1), cx, cy);
  c.font = LABEL;
  const names: Array<[string, number, string, number]> = [['You', -1, YOURS, match.wins[YOU]], ['Grit', 1, GRITS, match.wins[RIVAL]]];
  for (const [name, side, color, won] of names) {
    const edge = side < 0 ? board.left + 14 : board.right - 14;
    c.textAlign = side < 0 ? 'left' : 'right';
    c.fillStyle = color;
    c.fillText(name, edge, cy - 9);
    for (let i = 0; i < TO_WIN; i += 1) {
      c.beginPath();
      c.arc(edge - side * (5 + i * 16), cy + 10, 5, 0, Math.PI * 2);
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
    c.fillStyle = yours ? YOURS : GRITS;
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
    // The figures stand above the vacuums, over both lines.
    c.font = LINE;
    c.textAlign = 'center';
    if (grown >= 1) for (const [x, z, color, distance] of reach) {
      const [px, py] = screenAt(camera, w, h, x, 0.6, z - 1.4);
      plate(c, px - 22, py - 13, 44, 26, 13);
      c.fillStyle = color;
      c.fillText(distance.toFixed(1), px, py + 1);
    }
  }
  if (match.stage === 'ready' || (match.stage === 'live' && match.played < 2.5)) {
    c.font = LABEL;
    c.textAlign = 'center';
    const tags: Array<[string, number, number, string]> = [['You', you.x, you.z, YOURS], ['Grit', rival.x, rival.z, GRITS]];
    for (const [name, x, z, color] of tags) {
      const [px, py] = screenAt(camera, w, h, x, 0.6, z - 1.35);
      const wide = c.measureText(name).width + 18;
      plate(c, px - wide / 2, py - 12, wide, 24, 12);
      c.fillStyle = color;
      c.fillText(name, px, py + 1);
    }
  }

  // ---- the round cards -------------------------------------------------------------
  let head = '';
  let line = '';
  let color = INK;
  if (match.stage === 'ready') {
    head = `Round ${match.round + 1}`;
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
  // The card takes the half of the table the round was not decided in.
  const winner = match.stage === 'settled' && result ? match.vacs[result.winner] : null;
  const y = table.top + (table.bottom - table.top) * (winner && winner.z < 0.4 ? 0.66 : 0.2);
  c.textAlign = 'center';
  c.font = CARD;
  let wide = c.measureText(head).width;
  if (line) { c.font = LINE; wide = Math.max(wide, c.measureText(line).width); }
  const tall = line ? 92 : 64;
  plate(c, mid - wide / 2 - 24, y - 34, wide + 48, tall, 14);
  c.font = CARD;
  c.fillStyle = color;
  c.fillText(head, mid, y);
  if (line) { c.font = LINE; c.fillStyle = INK; c.fillText(line, mid, y + 36); }
}
