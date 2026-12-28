// Every surface in the kitchen is drawn here on a canvas: colour, and a second
// grey picture of the same marks for its relief.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { TABLE } from './vac';

export interface Surface { map: THREE.Texture; bump: THREE.Texture }

/** A repeatable stream of numbers, so the kitchen looks the same every time. */
export function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Paint = (color: CanvasRenderingContext2D, relief: CanvasRenderingContext2D, size: number, random: () => number) => void;

function surface(kit: Kit, size: number, seed: number, paint: Paint): Surface {
  const a = kit.canvas2d(size, size);
  const b = kit.canvas2d(size, size);
  const color = a.getContext('2d');
  const relief = b.getContext('2d');
  if (color && relief) {
    relief.fillStyle = '#808080';
    relief.fillRect(0, 0, size, size);
    paint(color, relief, size, seeded(seed));
  }
  const map = new THREE.CanvasTexture(a);
  map.colorSpace = THREE.SRGBColorSpace;
  const bump = new THREE.CanvasTexture(b);
  for (const texture of [map, bump]) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.anisotropy = 8;
  }
  return { map, bump };
}

/** The table top: planks, a target in the middle, two start marks and a woven ring near the edge. */
export function tableTop(kit: Kit): Surface {
  return surface(kit, kit.quality === 'low' ? 1024 : 2048, 11, (c, r, size, random) => {
    const unit = size / (TABLE * 2);
    const plank = size / 9;
    for (let i = 0; i < 9; i += 1) {
      const tone = 48 + random() * 9;
      c.fillStyle = `hsl(${(26 + random() * 5).toFixed(1)}, 52%, ${tone.toFixed(1)}%)`;
      c.fillRect(0, i * plank, size, plank + 1);
      for (let g = 0; g < 46; g += 1) {
        const y = i * plank + random() * plank;
        const sway = (random() - 0.5) * plank * 0.24;
        const dark = random();
        c.strokeStyle = `rgba(${dark > 0.4 ? '108, 58, 22' : '255, 220, 165'}, ${(0.05 + random() * 0.13).toFixed(3)})`;
        c.lineWidth = 1 + random() * size * 0.0016;
        c.beginPath();
        c.moveTo(0, y);
        c.bezierCurveTo(size * 0.3, y + sway, size * 0.65, y - sway, size, y + sway * 0.4);
        c.stroke();
        r.strokeStyle = `rgba(40, 40, 40, ${(0.08 + random() * 0.14).toFixed(3)})`;
        r.lineWidth = c.lineWidth;
        r.beginPath();
        r.moveTo(0, y);
        r.bezierCurveTo(size * 0.3, y + sway, size * 0.65, y - sway, size, y + sway * 0.4);
        r.stroke();
      }
      for (let k = 0; k < 2; k += 1) {
        const x = random() * size;
        const y = (i + 0.25 + random() * 0.5) * plank;
        for (let ring = 5; ring > 0; ring -= 1) {
          c.strokeStyle = `rgba(92, 46, 16, ${(0.1 + 0.05 * (5 - ring)).toFixed(2)})`;
          c.lineWidth = size * 0.0014;
          c.beginPath();
          c.ellipse(x, y, ring * size * 0.0042, ring * size * 0.0021, 0, 0, Math.PI * 2);
          c.stroke();
        }
      }
      c.fillStyle = 'rgba(70, 34, 10, 0.55)';
      c.fillRect(0, i * plank - 1.5, size, 3);
      r.fillStyle = '#101010';
      r.fillRect(0, i * plank - 2, size, 4);
    }
    const mid = size / 2;
    // The middle: what the clock measures to.
    const rings: Array<[number, string]> = [[1.5, 'rgba(255, 244, 222, 0.5)'], [1.32, 'rgba(178, 58, 40, 0.72)'], [0.78, 'rgba(255, 244, 222, 0.78)'], [0.3, 'rgba(178, 58, 40, 0.9)']];
    for (const [radius, fill] of rings) {
      c.fillStyle = fill;
      c.beginPath();
      c.arc(mid, mid, radius * unit, 0, Math.PI * 2);
      c.fill();
    }
    // Start marks, as on a sumo ring.
    c.fillStyle = 'rgba(255, 244, 222, 0.75)';
    for (const x of [-2.75, 2.55]) c.fillRect(mid + x * unit, mid - 0.9 * unit, 0.2 * unit, 1.8 * unit);
    // A painted band where the cliff sensors wake up.
    c.strokeStyle = 'rgba(178, 58, 40, 0.55)';
    c.lineWidth = 0.12 * unit;
    c.setLineDash([0.42 * unit, 0.3 * unit]);
    c.beginPath();
    c.arc(mid, mid, (TABLE - 1.25) * unit, 0, Math.PI * 2);
    c.stroke();
    c.setLineDash([]);
    const shade = c.createRadialGradient(mid, mid, size * 0.3, mid, mid, size * 0.5);
    shade.addColorStop(0, 'rgba(60, 26, 6, 0)');
    shade.addColorStop(1, 'rgba(60, 26, 6, 0.28)');
    c.fillStyle = shade;
    c.fillRect(0, 0, size, size);
  });
}

/** Kitchen floor: two tones of worn tile with sunk grout. One texture holds four tiles. */
export function floorTiles(kit: Kit): Surface {
  return surface(kit, 512, 23, (c, r, size, random) => {
    const half = size / 2;
    for (let i = 0; i < 4; i += 1) {
      const x = (i % 2) * half;
      const y = Math.floor(i / 2) * half;
      const pale = (i % 2) === Math.floor(i / 2);
      c.fillStyle = pale ? '#a3957c' : '#41595a';
      c.fillRect(x, y, half, half);
      for (let s = 0; s < 420; s += 1) {
        c.fillStyle = random() > 0.5 ? 'rgba(255, 255, 255, 0.06)' : 'rgba(20, 20, 20, 0.07)';
        const d = 1 + random() * 5;
        c.fillRect(x + random() * half, y + random() * half, d, d);
      }
      r.fillStyle = '#9a9a9a';
      r.fillRect(x + 5, y + 5, half - 10, half - 10);
    }
    c.fillStyle = '#4b4236';
    r.fillStyle = '#1c1c1c';
    for (const at of [0, half]) for (const pen of [c, r]) {
      pen.fillRect(at - 4, 0, 8, size);
      pen.fillRect(0, at - 4, size, 8);
    }
    for (const pen of [c, r]) { pen.fillRect(size - 4, 0, 4, size); pen.fillRect(0, size - 4, size, 4); }
  });
}

/** Fine speckle for plastic, enamel and painted wood. The colour is near white, to be tinted by the material. */
export function grain(kit: Kit): Surface {
  return surface(kit, 256, 37, (c, r, size, random) => {
    c.fillStyle = '#f4f4f4';
    c.fillRect(0, 0, size, size);
    for (let i = 0; i < 2600; i += 1) {
      const x = random() * size;
      const y = random() * size;
      const v = Math.floor(random() * 255);
      c.fillStyle = `rgba(${v}, ${v}, ${v}, 0.09)`;
      c.fillRect(x, y, 2, 2);
      r.fillStyle = `rgba(${v}, ${v}, ${v}, 0.3)`;
      r.fillRect(x, y, 2, 2);
    }
  });
}

/** Woven cloth for the rug, the cushions and the belts. */
export function weave(kit: Kit): Surface {
  return surface(kit, 256, 41, (c, r, size, random) => {
    const n = 32;
    const cell = size / n;
    for (let y = 0; y < n; y += 1) for (let x = 0; x < n; x += 1) {
      const over = (x + y) % 2 === 0;
      const tone = (over ? 244 : 206) - random() * 22;
      c.fillStyle = `rgb(${tone.toFixed(0)}, ${tone.toFixed(0)}, ${tone.toFixed(0)})`;
      c.fillRect(x * cell, y * cell, cell, cell);
      r.fillStyle = over ? '#d8d8d8' : '#4a4a4a';
      r.fillRect(x * cell + 1, y * cell + 1, cell - 2, cell - 2);
    }
  });
}

/** Chevrons for the arrow that shows where a dash would go. Runs along x. */
export function chevrons(kit: Kit): THREE.Texture {
  const canvas = kit.canvas2d(128, 128);
  const c = canvas.getContext('2d');
  if (c) {
    c.clearRect(0, 0, 128, 128);
    c.fillStyle = 'rgba(255, 255, 255, 0.28)';
    c.fillRect(0, 0, 128, 128);
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.moveTo(20, 0); c.lineTo(64, 0); c.lineTo(108, 64); c.lineTo(64, 128); c.lineTo(20, 128); c.lineTo(64, 64);
    c.closePath();
    c.fill();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  return texture;
}

/** A soft round spot, for dust in the light and for steam. */
export function softDot(kit: Kit): THREE.Texture {
  const canvas = kit.canvas2d(64, 64);
  const c = canvas.getContext('2d');
  if (c) {
    const glow = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    glow.addColorStop(0, 'rgba(255, 255, 255, 1)');
    glow.addColorStop(0.35, 'rgba(255, 255, 255, 0.55)');
    glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    c.fillStyle = glow;
    c.fillRect(0, 0, 64, 64);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
