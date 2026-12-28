// What lies on the table, drawn: crumb piles, the spill, the arrow that shows
// where a dash would go, and the loose bits that fly when something happens.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { PILES, SPILL_POINTS, type Pile, type Spill } from './table';
import { chevrons, grain, seeded } from './textures';
import { dashReach, type Vac } from './vac';

const PER_PILE = 13;
const matrix = new THREE.Matrix4();
const at = new THREE.Vector3();
const turn = new THREE.Quaternion();
const euler = new THREE.Euler();
const size = new THREE.Vector3();

export interface CrumbPiles { update(piles: Pile[], time: number): void }

export function buildCrumbs(kit: Kit, scene: THREE.Scene): CrumbPiles {
  const speckle = grain(kit);
  const mesh = new THREE.InstancedMesh(
    new THREE.IcosahedronGeometry(1, 1),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, map: speckle.map, bumpMap: speckle.bump, bumpScale: 6, flatShading: true }),
    PILES * PER_PILE,
  );
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  const random = seeded(71);
  const bits: Array<{ x: number; z: number; s: number; r: number }> = [];
  const tint = new THREE.Color();
  for (let i = 0; i < PILES * PER_PILE; i += 1) {
    const a = random() * Math.PI * 2;
    const first = i % PER_PILE === 0;
    const r = first ? 0 : 0.2 + Math.sqrt(random()) * 0.55;
    bits.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, s: first ? 0.3 : 0.08 + random() * 0.13, r: random() * 6 });
    tint.setHSL(0.055 + random() * 0.03, 0.7, 0.2 + random() * 0.2);
    mesh.setColorAt(i, tint);
  }
  scene.add(mesh);
  // A warm ring under each pile, so crumbs are seen at a glance on warm wood.
  const halos: THREE.Mesh[] = [];
  const halo = new THREE.MeshBasicMaterial({ color: 0xfff0b8, transparent: true, opacity: 0.75, depthWrite: false });
  for (let i = 0; i < PILES; i += 1) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.86, 0.95, 48).rotateX(-Math.PI / 2), halo);
    ring.position.y = 0.012;
    scene.add(ring);
    halos.push(ring);
  }
  return {
    update(piles, time) {
      for (let p = 0; p < PILES; p += 1) {
        const pile = piles[p];
        const fall = Math.max(0, 1 - pile.age / 0.35);
        halos[p].visible = pile.live && pile.age > 0.35;
        halos[p].position.set(pile.x, 0.012, pile.z);
        halos[p].scale.setScalar(kit.reducedMotion ? 1 : 1 + Math.sin(time * 4 + p) * 0.06);
        for (let i = 0; i < PER_PILE; i += 1) {
          const bit = bits[p * PER_PILE + i];
          const s = pile.live ? bit.s : 0;
          at.set(pile.x + bit.x, bit.s * 0.55 + fall * fall * (3 + bit.r * 0.5), pile.z + bit.z);
          euler.set(bit.r, bit.r * 2 + fall * 5, bit.r * 0.7);
          mesh.setMatrixAt(p * PER_PILE + i, matrix.compose(at, turn.setFromEuler(euler), size.set(s, s * 0.8, s)));
        }
      }
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}

export interface SpillModel { lay(spill: Spill): void; update(time: number): void }

const SPILL_RINGS = [0, 0.45, 0.78, 0.91, 0.97, 1];
const SPILL_RISE = [0.03, 0.034, 0.045, 0.05, 0.035, 0.004];

export function buildSpill(kit: Kit, scene: THREE.Scene): SpillModel {
  const speckle = grain(kit);
  const count = SPILL_RINGS.length * SPILL_POINTS;
  const positions = new Float32Array(count * 3);
  const uvs = new Float32Array(count * 2);
  const index: number[] = [];
  for (let r = 0; r + 1 < SPILL_RINGS.length; r += 1) for (let i = 0; i < SPILL_POINTS; i += 1) {
    const j = (i + 1) % SPILL_POINTS;
    const a = r * SPILL_POINTS + i;
    const b = r * SPILL_POINTS + j;
    const c = a + SPILL_POINTS;
    const d = b + SPILL_POINTS;
    index.push(a, b, c, b, d, c);
  }
  const geometry = new THREE.BufferGeometry();
  const points = new THREE.BufferAttribute(positions, 3);
  geometry.setAttribute('position', points);
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geometry.setIndex(index);
  const juice = new THREE.MeshPhysicalMaterial({
    color: 0x5e1246, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.03, transparent: true, opacity: 0.93, side: THREE.DoubleSide,
    bumpMap: speckle.bump, bumpScale: 0.35, envMapIntensity: 1.3,
  });
  const mesh = new THREE.Mesh(geometry, juice);
  mesh.receiveShadow = true;
  scene.add(mesh);
  const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 16, 10), juice, 9);
  drops.receiveShadow = true;
  drops.frustumCulled = false;
  scene.add(drops);
  const random = seeded(9);
  return {
    lay(spill) {
      for (let r = 0; r < SPILL_RINGS.length; r += 1) for (let i = 0; i < SPILL_POINTS; i += 1) {
        const a = (i / SPILL_POINTS) * Math.PI * 2;
        const reach = spill.reach[i] * SPILL_RINGS[r];
        const k = r * SPILL_POINTS + i;
        const x = Math.cos(a) * reach;
        const z = Math.sin(a) * reach;
        points.setXYZ(k, x, SPILL_RISE[r], z);
        uvs[k * 2] = x * 0.4;
        uvs[k * 2 + 1] = z * 0.4;
      }
      points.needsUpdate = true;
      geometry.getAttribute('uv').needsUpdate = true;
      geometry.computeVertexNormals();
      geometry.computeBoundingSphere();
      mesh.position.set(spill.x, 0.004, spill.z);
      for (let i = 0; i < 9; i += 1) {
        const k = Math.floor(random() * SPILL_POINTS);
        const a = (k / SPILL_POINTS) * Math.PI * 2;
        const d = spill.reach[k] + 0.12 + random() * 0.35;
        const s = 0.05 + random() * 0.09;
        at.set(spill.x + Math.cos(a) * d, 0.004, spill.z + Math.sin(a) * d);
        drops.setMatrixAt(i, matrix.compose(at, turn.identity(), size.set(s, s * 0.3, s)));
      }
      drops.instanceMatrix.needsUpdate = true;
    },
    update(time) { speckle.bump.offset.set(Math.sin(time * 0.2) * 0.04, time * 0.006); },
  };
}

export interface Arrow { update(v: Vac, dt: number): void; hide(): void }

/** On the table ahead of a charging vacuum: as long as the dash will be. Both of them have one, so a charge can be read and dodged. */
export function buildArrow(kit: Kit, scene: THREE.Scene, color: number): Arrow {
  const texture = chevrons(kit);
  const material = new THREE.MeshBasicMaterial({ map: texture, color, transparent: true, opacity: 0, depthWrite: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.8).rotateX(-Math.PI / 2).translate(0.5, 0, 0), material);
  mesh.position.y = 0.05;
  mesh.renderOrder = 2;
  mesh.visible = false;
  scene.add(mesh);
  let shown = 0;
  return {
    update(v, dt) {
      shown += ((v.charging && !v.off ? 1 : 0) - shown) * Math.min(1, dt * 18);
      mesh.visible = shown > 0.02;
      if (!mesh.visible) return;
      if (v.charging) {
        const length = Math.max(0.4, dashReach(v.charge, v.boost > 0) - 0.2);
        mesh.scale.set(length, 1, 0.75 + v.charge * 0.6);
        texture.repeat.x = length / 0.8;
      }
      mesh.position.x = v.x + Math.cos(v.heading) * 1.05;
      mesh.position.z = v.z + Math.sin(v.heading) * 1.05;
      mesh.rotation.y = -v.heading;
      if (!kit.reducedMotion) texture.offset.x -= dt * (1.2 + v.charge * 3);
      material.opacity = shown * (0.5 + v.charge * 0.4);
    },
    hide() { shown = 0; mesh.visible = false; },
  };
}

interface Bit { x: number; y: number; z: number; vx: number; vy: number; vz: number; life: number; full: number; s: number; to: Vac | null }

/** Loose bits: crumbs, sparks, dust and drops. They fly, bounce once and shrink away. */
export class Bits {
  private bits: Bit[] = [];
  private next = 0;
  private mesh: THREE.InstancedMesh;
  private rings: Array<{ mesh: THREE.Mesh; material: THREE.MeshBasicMaterial; age: number; reach: number }> = [];
  private ringNext = 0;

  constructor(kit: Kit, scene: THREE.Scene) {
    const speckle = grain(kit);
    const count = kit.quality === 'low' ? 90 : 240;
    this.mesh = new THREE.InstancedMesh(
      new THREE.IcosahedronGeometry(1, 0),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, map: speckle.map, bumpMap: speckle.bump }),
      count,
    );
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    const white = new THREE.Color(0xffffff);
    for (let i = 0; i < count; i += 1) {
      this.bits.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0, full: 1, s: 0, to: null });
      this.mesh.setColorAt(i, white);
    }
    scene.add(this.mesh);
    for (let i = 0; i < 4; i += 1) {
      const material = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false });
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.88, 1, 64).rotateX(-Math.PI / 2), material);
      ring.visible = false;
      ring.renderOrder = 3;
      scene.add(ring);
      this.rings.push({ mesh: ring, material, age: 1, reach: 1 });
    }
  }

  throwFrom(x: number, y: number, z: number, count: number, speed: number, scale: number, color: THREE.Color, dirX = 0, dirZ = 0, to: Vac | null = null): void {
    for (let i = 0; i < count; i += 1) {
      const slot = this.next;
      this.next = (this.next + 1) % this.bits.length;
      const bit = this.bits[slot];
      const a = Math.random() * Math.PI * 2;
      const v = speed * (0.35 + Math.random() * 0.65);
      bit.x = x + Math.cos(a) * 0.2; bit.y = y; bit.z = z + Math.sin(a) * 0.2;
      bit.vx = Math.cos(a) * v + dirX; bit.vz = Math.sin(a) * v + dirZ;
      bit.vy = speed * (0.3 + Math.random() * 0.5);
      bit.full = to ? 0.35 : 0.45 + Math.random() * 0.5;
      bit.life = bit.full;
      bit.s = scale * (0.6 + Math.random() * 0.8);
      bit.to = to;
      this.mesh.setColorAt(slot, color);
    }
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }

  ring(x: number, y: number, z: number, reach: number, color: number): void {
    const ring = this.rings[this.ringNext];
    this.ringNext = (this.ringNext + 1) % this.rings.length;
    ring.age = 0;
    ring.reach = reach;
    ring.material.color.set(color);
    ring.mesh.position.set(x, y, z);
    ring.mesh.visible = true;
  }

  update(dt: number, floorAt: (x: number, z: number) => number): void {
    for (let i = 0; i < this.bits.length; i += 1) {
      const bit = this.bits[i];
      if (bit.life > 0) {
        bit.life -= dt;
        if (bit.to) {
          const k = Math.min(1, dt * 14);
          bit.x += (bit.to.x - bit.x) * k; bit.z += (bit.to.z - bit.z) * k; bit.y += (0.15 - bit.y) * k;
        } else {
          bit.vy -= 16 * dt;
          bit.x += bit.vx * dt; bit.y += bit.vy * dt; bit.z += bit.vz * dt;
          const ground = floorAt(bit.x, bit.z) + bit.s;
          if (bit.y < ground && bit.vy < 0) { bit.y = ground; bit.vy *= -0.35; bit.vx *= 0.6; bit.vz *= 0.6; }
        }
      }
      const s = bit.life > 0 ? bit.s * Math.min(1, (bit.life / bit.full) * 1.6) : 0;
      at.set(bit.x, bit.y, bit.z);
      euler.set(bit.life * 9, bit.life * 7 + i, 0);
      this.mesh.setMatrixAt(i, matrix.compose(at, turn.setFromEuler(euler), size.set(s, s, s)));
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    for (const ring of this.rings) {
      if (ring.age >= 1) continue;
      ring.age = Math.min(1, ring.age + dt * 3);
      const eased = 1 - Math.pow(1 - ring.age, 3);
      ring.mesh.scale.setScalar(0.3 + eased * ring.reach);
      ring.material.opacity = (1 - ring.age) * 0.75;
      if (ring.age >= 1) ring.mesh.visible = false;
    }
  }
}
