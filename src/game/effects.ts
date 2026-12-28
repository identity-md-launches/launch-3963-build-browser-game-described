// The loud half of what play looks like: the streak behind a dash, the star of a
// hit, paper for the winner, and the dust that hangs in the evening light.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { grain, softDot } from './textures';
import { TABLE, type Vac } from './vac';

const at = new THREE.Vector3();
const turn = new THREE.Quaternion();
const euler = new THREE.Euler();
const size = new THREE.Vector3();
const matrix = new THREE.Matrix4();

/**
 * Drawn between the scene and the glow. A glint on a sliver of plastic can come out of the shading as
 * infinite or as no number at all, and the glow would spread that one pixel over the whole view.
 */
export const LEVEL_LIGHT = {
  name: 'LevelLight',
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse;
    varying vec2 vUv;
    float level(float v) { return v >= 0.0 && v < 1000.0 ? min(v, 6.0) : 0.4; }
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      gl_FragColor = vec4(level(c.r), level(c.g), level(c.b), 1.0);
    }`,
};

const TAIL = 16;
const TAIL_SECONDS = 0.26;

/** A band of light where a vacuum has just dashed. It shortens as it cools. */
export class Streak {
  private spots: Array<{ x: number; z: number; age: number }> = [];
  private points = new THREE.BufferAttribute(new Float32Array(TAIL * 6), 3);
  private tints = new THREE.BufferAttribute(new Float32Array(TAIL * 8), 4);
  private mesh: THREE.Mesh;
  private tint: THREE.Color;

  constructor(private kit: Kit, scene: THREE.Scene, color: number) {
    this.tint = new THREE.Color(color);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', this.points);
    geometry.setAttribute('color', this.tints);
    const index: number[] = [];
    for (let i = 0; i + 1 < TAIL; i += 1) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    geometry.setIndex(index);
    this.mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
    this.mesh.position.y = 0.075;
    this.mesh.renderOrder = 2;
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    scene.add(this.mesh);
  }

  clear(): void { this.spots.length = 0; this.mesh.visible = false; }

  update(dt: number, v: Vac): void {
    for (const spot of this.spots) spot.age += dt;
    while (this.spots.length > 0 && this.spots[0].age > TAIL_SECONDS) this.spots.shift();
    if ((v.dash > 0 || v.lunge > 0.2) && !v.off) {
      this.spots.push({ x: v.x, z: v.z, age: 0 });
      if (this.spots.length > TAIL) this.spots.shift();
    }
    const n = this.spots.length;
    this.mesh.visible = n > 1;
    if (n < 2) return;
    const strength = this.kit.reducedMotion ? 0.35 : 0.75;
    for (let i = 0; i < TAIL; i += 1) {
      const spot = this.spots[Math.min(i, n - 1)];
      const a = this.spots[Math.max(0, Math.min(i, n - 1) - 1)];
      const b = this.spots[Math.min(n - 1, i + 1)];
      const long = Math.hypot(b.x - a.x, b.z - a.z) || 1;
      const nx = -(b.z - a.z) / long;
      const nz = (b.x - a.x) / long;
      const fresh = 1 - spot.age / TAIL_SECONDS;
      const half = 0.18 + 0.68 * fresh;
      const inside = Math.hypot(spot.x, spot.z) < TABLE - 0.5 ? 1 : 0;
      for (const [k, side] of [[0, 1], [1, -1]]) {
        this.points.setXYZ(i * 2 + k, spot.x + nx * half * side, 0, spot.z + nz * half * side);
        this.tints.setXYZW(i * 2 + k, this.tint.r, this.tint.g, this.tint.b, fresh * fresh * strength * inside);
      }
    }
    this.points.needsUpdate = true;
    this.tints.needsUpdate = true;
  }
}

function starShape(spikes: number, inner: number): THREE.BufferGeometry {
  const positions: number[] = [0, 0, 0];
  const index: number[] = [];
  const n = spikes * 2;
  for (let i = 0; i < n; i += 1) {
    const a = (i / n) * Math.PI * 2;
    const r = i % 2 === 0 ? 0.72 + 0.28 * Math.sin(i * 2.7 + 1) : inner;
    positions.push(Math.cos(a) * r, 0, Math.sin(a) * r);
    index.push(0, ((i + 1) % n) + 1, i + 1);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));
  geometry.setIndex(index);
  return geometry;
}

/** The star that bursts where one rams the other: a bright heart in the colour of whoever landed it. */
export class HitStars {
  private stars: Array<{ group: THREE.Group; rim: THREE.MeshBasicMaterial; heart: THREE.MeshBasicMaterial; age: number; reach: number }> = [];
  private next = 0;

  constructor(private kit: Kit, scene: THREE.Scene) {
    const big = starShape(11, 0.42);
    const small = starShape(11, 0.3).scale(0.62, 1, 0.62);
    for (let i = 0; i < 3; i += 1) {
      const rim = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide });
      const heart = new THREE.MeshBasicMaterial({ color: 0xfff6e0, transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide });
      const group = new THREE.Group();
      const back = new THREE.Mesh(big, rim);
      const front = new THREE.Mesh(small, heart);
      back.renderOrder = 5;
      front.renderOrder = 6;
      group.add(back, front);
      group.visible = false;
      scene.add(group);
      this.stars.push({ group, rim, heart, age: 1, reach: 1 });
    }
  }

  burst(x: number, z: number, strength: number, color: number): void {
    // It is a flash, so it is left out for a player who asked for less motion.
    if (this.kit.reducedMotion) return;
    const star = this.stars[this.next];
    this.next = (this.next + 1) % this.stars.length;
    star.age = 0;
    star.reach = 0.9 + strength * 1.5;
    star.rim.color.set(color);
    star.group.position.set(x, 0.9, z);
    star.group.rotation.y = Math.random() * 6;
    star.group.visible = true;
  }

  update(dt: number): void {
    for (const star of this.stars) {
      if (star.age >= 1) continue;
      star.age = Math.min(1, star.age + dt * 4.6);
      const out = 1 - Math.pow(1 - star.age, 3);
      star.group.scale.setScalar(star.reach * (0.35 + 0.65 * out));
      star.rim.opacity = (1 - star.age) * 0.95;
      star.heart.opacity = Math.max(0, 1 - star.age * 1.5) * 0.85;
      if (star.age >= 1) star.group.visible = false;
    }
  }
}

interface Scrap { x: number; y: number; z: number; drift: number; fall: number; spin: number; age: number; life: number }

/** Paper thrown over the table for a winner. It flutters down and lies there for a moment. */
export class Paper {
  private scraps: Scrap[] = [];
  private mesh: THREE.InstancedMesh;
  private next = 0;
  private busy = false;

  constructor(kit: Kit, scene: THREE.Scene) {
    const speckle = grain(kit);
    const count = kit.quality === 'low' ? 50 : 130;
    this.mesh = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(0.24, 0.15).rotateX(-Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, side: THREE.DoubleSide, map: speckle.map, bumpMap: speckle.bump }),
      count,
    );
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.mesh.visible = false;
    const white = new THREE.Color(0xffffff);
    for (let i = 0; i < count; i += 1) {
      this.scraps.push({ x: 0, y: 0, z: 0, drift: 0, fall: 1, spin: 0, age: 1, life: 1 });
      this.mesh.setColorAt(i, white);
    }
    scene.add(this.mesh);
  }

  clear(): void { for (const scrap of this.scraps) scrap.age = scrap.life; }

  /** part: how much of the pool to throw, 0 to 1. */
  drop(part: number, colors: THREE.Color[]): void {
    const n = Math.round(this.scraps.length * part);
    for (let i = 0; i < n; i += 1) {
      const slot = this.next;
      this.next = (this.next + 1) % this.scraps.length;
      const scrap = this.scraps[slot];
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * (TABLE - 0.8);
      scrap.x = Math.cos(a) * r; scrap.z = Math.sin(a) * r;
      scrap.y = 6 + Math.random() * 7;
      scrap.drift = Math.random() * 6;
      scrap.fall = 3 + Math.random() * 2.2;
      scrap.spin = 2 + Math.random() * 5;
      scrap.age = 0;
      scrap.life = 6 + Math.random() * 2;
      this.mesh.setColorAt(slot, colors[i % colors.length]);
    }
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    this.busy = true;
  }

  update(dt: number): void {
    this.mesh.visible = this.busy;
    if (!this.busy) return;
    this.busy = false;
    for (let i = 0; i < this.scraps.length; i += 1) {
      const scrap = this.scraps[i];
      scrap.age = Math.min(scrap.life, scrap.age + dt);
      const left = scrap.life - scrap.age;
      if (left > 0) this.busy = true;
      const flying = scrap.y > 0.03 + (i % 5) * 0.004;
      if (flying) {
        scrap.y -= scrap.fall * dt;
        scrap.x += Math.sin(scrap.age * 2.6 + scrap.drift) * dt * 0.9;
        scrap.z += Math.cos(scrap.age * 2.1 + scrap.drift) * dt * 0.7;
        euler.set(Math.sin(scrap.age * scrap.spin) * 0.9, scrap.drift + scrap.age, Math.cos(scrap.age * scrap.spin) * 0.7);
      } else euler.set(0, scrap.drift, 0);
      const s = left > 0 ? Math.min(1, left * 2) : 0;
      this.mesh.setMatrixAt(i, matrix.compose(at.set(scrap.x, scrap.y, scrap.z), turn.setFromEuler(euler), size.set(s, s, s)));
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

/** Dust in the light over the table. It only drifts, and there is none at low quality. */
export class Motes {
  private points: THREE.Points | null = null;

  constructor(private kit: Kit, scene: THREE.Scene) {
    if (kit.quality === 'low') return;
    const count = 90;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = 0.6 + Math.random() * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.points = new THREE.Points(geometry, new THREE.PointsMaterial({
      color: 0xffdca4, size: 0.13, map: softDot(kit), transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.points.renderOrder = 4;
    scene.add(this.points);
  }

  update(time: number): void {
    if (!this.points || this.kit.reducedMotion) return;
    this.points.position.set(Math.sin(time * 0.09) * 1.6, Math.sin(time * 0.13) * 0.5, Math.cos(time * 0.07) * 1.4);
    this.points.rotation.y = time * 0.012;
  }
}
