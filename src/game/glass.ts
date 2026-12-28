// The glass the drink came out of. It lies at the rim side of the spill until a
// vacuum knocks it, then it rolls and may go over the edge. It weighs nothing
// in the bout: a vacuum brushes it aside and is not slowed.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Spill } from './table';
import { grain } from './textures';
import { BODY, FLOOR, TABLE, type Vac } from './vac';

const RADIUS = 0.42;
const LONG = 1.15;

export interface Glass {
  lay(spill: Spill): void;
  /** Says when it was knocked or when it reached the floor in this step. */
  update(dt: number, vacs: readonly [Vac, Vac]): 'knocked' | 'fell' | null;
  readonly x: number;
  readonly z: number;
}

export function buildGlass(kit: Kit, scene: THREE.Scene): Glass {
  const speckle = grain(kit);
  const group = new THREE.Group();
  // roll holds the glass on its side, so that turning it about its own length rolls it.
  const roll = new THREE.Group();
  group.add(roll);
  const profile: THREE.Vector2[] = [
    new THREE.Vector2(0.001, 0), new THREE.Vector2(0.3, 0), new THREE.Vector2(0.33, 0.05), new THREE.Vector2(RADIUS, LONG),
    new THREE.Vector2(RADIUS - 0.045, LONG), new THREE.Vector2(0.28, 0.12), new THREE.Vector2(0.001, 0.12),
  ];
  const clear = new THREE.MeshPhysicalMaterial({
    color: 0xa9cfd2, roughness: 0.04, clearcoat: 1, transparent: true, opacity: 0.2, side: THREE.DoubleSide, envMapIntensity: 1.1, bumpMap: speckle.bump, bumpScale: 0.15, depthWrite: false,
  });
  const cup = new THREE.Mesh(new THREE.LatheGeometry(profile, 40), clear);
  cup.position.y = -LONG / 2;
  cup.castShadow = true;
  const dregs = new THREE.Mesh(
    new THREE.CylinderGeometry(0.315, 0.285, 0.16, 28),
    new THREE.MeshPhysicalMaterial({ color: 0x6d1650, roughness: 0.12, clearcoat: 1, bumpMap: speckle.bump, bumpScale: 0.2 }),
  );
  dregs.position.y = -LONG / 2 + 0.2;
  // The rim catches the light, so that clear glass still reads on wood.
  const lip = new THREE.Mesh(
    new THREE.TorusGeometry(RADIUS - 0.02, 0.022, 8, 40).rotateX(Math.PI / 2),
    new THREE.MeshPhysicalMaterial({ color: 0xf2fbfa, roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.85, bumpMap: speckle.bump, bumpScale: 0.1 }),
  );
  lip.position.y = LONG / 2;
  const straw = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 1.7, 10),
    new THREE.MeshStandardMaterial({ color: 0xe8b23c, roughness: 0.6, map: speckle.map, bumpMap: speckle.bump }),
  );
  straw.position.set(0.12, 0.36, 0);
  straw.rotation.z = -0.24;
  straw.castShadow = true;
  roll.add(cup, dregs, lip, straw);
  roll.rotation.z = Math.PI / 2;
  scene.add(group);

  const at = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, turn: 0, spin: 0, over: false, still: true };
  const pose = (): void => {
    group.position.set(at.x, at.y + RADIUS, at.z);
    group.rotation.y = at.turn;
    roll.rotation.x = at.spin;
  };

  return {
    get x() { return at.x; },
    get z() { return at.z; },
    lay(spill) {
      const out = Math.hypot(spill.x, spill.z) || 1;
      const ox = spill.x / out;
      const oz = spill.z / out;
      const far = Math.min(TABLE - 1.05, out + 1.75);
      at.x = ox * far; at.z = oz * far; at.y = 0;
      at.vx = 0; at.vy = 0; at.vz = 0;
      // The mouth points back at the spill, a little askew.
      at.turn = Math.atan2(-oz, ox) + 0.35;
      at.spin = 0.4;
      at.over = false;
      at.still = true;
      pose();
    },
    update(dt, vacs) {
      let what: 'knocked' | 'fell' | null = null;
      if (!at.over) {
        for (const v of vacs) {
          if (v.off) continue;
          const dx = at.x - v.x;
          const dz = at.z - v.z;
          const gap = Math.hypot(dx, dz) || 1;
          const reach = BODY + RADIUS + 0.08;
          if (gap >= reach) continue;
          at.x = v.x + (dx / gap) * reach;
          at.z = v.z + (dz / gap) * reach;
          const push = Math.max(0.8, (v.vx * dx + v.vz * dz) / gap);
          const now = (at.vx * dx + at.vz * dz) / gap;
          if (push > now) {
            at.vx += (dx / gap) * (push * 1.25 - now);
            at.vz += (dz / gap) * (push * 1.25 - now);
            if (push - now > 1.5) what = 'knocked';
          }
          at.still = false;
        }
        const slow = Math.exp(-1.5 * dt);
        at.vx *= slow; at.vz *= slow;
        if (Math.hypot(at.x, at.z) > TABLE + 0.05) at.over = true;
      } else if (at.y > FLOOR + 0.25) {
        at.vy -= 20 * dt;
        at.y += at.vy * dt;
        if (at.y <= FLOOR + 0.25) { at.y = FLOOR + 0.25; at.vx *= 0.3; at.vz *= 0.3; what = 'fell'; }
      } else { at.vx *= Math.exp(-3 * dt); at.vz *= Math.exp(-3 * dt); }
      if (at.still) return null;
      at.x += at.vx * dt; at.z += at.vz * dt;
      const speed = Math.hypot(at.vx, at.vz);
      if (speed > 0.3) {
        // It swings round until it lies across the way it is going, and rolls.
        const across = Math.atan2(at.vx, at.vz);
        let swing = (across - at.turn) % Math.PI;
        if (swing > Math.PI / 2) swing -= Math.PI;
        if (swing < -Math.PI / 2) swing += Math.PI;
        at.turn += swing * Math.min(1, dt * 6);
      }
      at.spin += (speed / RADIUS) * dt;
      pose();
      return what;
    },
  };
}
