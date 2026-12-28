// What play leaves on the table, or lights up on it: tracks from wet wheels and
// from dashes, a warning on the rim, the rings that measure who is nearer the
// middle in the last seconds, and the light of a hit.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { grain } from './textures';
import { TABLE, fromMiddle, type Vac } from './vac';

const flat = new THREE.Euler();
const place = new THREE.Vector3();
const turn = new THREE.Quaternion();
const size = new THREE.Vector3();
const matrix = new THREE.Matrix4();

const STEP = 0.36;
const WHEEL = 0.5;
const SOAK_SECONDS = 1.1;

interface Mark { x: number; z: number; heading: number; age: number; life: number; wide: number }

/** One kind of track: a pool of short strips that lie flat, thin out and go. */
class Strips {
  private marks: Mark[] = [];
  private next = 0;
  private mesh: THREE.InstancedMesh;

  constructor(scene: THREE.Scene, material: THREE.Material, count: number, private height: number) {
    this.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), material, count);
    this.mesh.frustumCulled = false;
    this.mesh.receiveShadow = true;
    for (let i = 0; i < count; i += 1) this.marks.push({ x: 0, z: 0, heading: 0, age: 1, life: 1, wide: 0 });
    scene.add(this.mesh);
  }

  add(x: number, z: number, heading: number, wide: number, life: number): void {
    if (Math.hypot(x, z) > TABLE - 0.62) return;
    const mark = this.marks[this.next];
    this.next = (this.next + 1) % this.marks.length;
    mark.x = x; mark.z = z; mark.heading = heading; mark.wide = wide; mark.age = 0; mark.life = life;
  }

  clear(): void { for (const mark of this.marks) mark.age = mark.life; }

  update(dt: number): void {
    for (let i = 0; i < this.marks.length; i += 1) {
      const mark = this.marks[i];
      mark.age = Math.min(mark.life, mark.age + dt);
      const left = 1 - mark.age / mark.life;
      const wide = mark.wide * Math.min(1, left * 1.7);
      flat.set(0, -mark.heading, 0);
      this.mesh.setMatrixAt(i, matrix.compose(place.set(mark.x, this.height, mark.z), turn.setFromEuler(flat), size.set(left > 0 ? STEP * 1.25 : 0, 1, wide)));
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

export class Tracks {
  private wet: Strips;
  private scuff: Strips;
  /** For each vacuum: how wet its wheels still are, and where it last left a mark. */
  private wheels = [{ soak: 0, x: 0, z: 0 }, { soak: 0, x: 0, z: 0 }];

  constructor(kit: Kit, scene: THREE.Scene) {
    const speckle = grain(kit);
    const count = kit.quality === 'low' ? 60 : 150;
    this.wet = new Strips(scene, new THREE.MeshPhysicalMaterial({
      color: 0x7a1c58, roughness: 0.1, clearcoat: 1, transparent: true, opacity: 0.62, depthWrite: false, bumpMap: speckle.bump, bumpScale: 0.3,
    }), count, 0.012);
    this.scuff = new Strips(scene, new THREE.MeshStandardMaterial({
      color: 0x3a2113, roughness: 0.95, transparent: true, opacity: 0.34, depthWrite: false, map: speckle.map, bumpMap: speckle.bump,
    }), count, 0.009);
  }

  clear(): void {
    this.wet.clear();
    this.scuff.clear();
    for (const wheel of this.wheels) wheel.soak = 0;
  }

  update(dt: number, vacs: readonly [Vac, Vac]): void {
    for (let who = 0; who < 2; who += 1) {
      const v = vacs[who];
      const wheel = this.wheels[who];
      wheel.soak = v.wet ? 1 : Math.max(0, wheel.soak - dt / SOAK_SECONDS);
      if (v.off || Math.hypot(v.x - wheel.x, v.z - wheel.z) < STEP) continue;
      const going = Math.atan2(v.z - wheel.z, v.x - wheel.x);
      wheel.x = v.x; wheel.z = v.z;
      const wetNow = !v.wet && wheel.soak > 0;
      if (!wetNow && v.dash <= 0 && v.stun <= 0) continue;
      for (const s of [-WHEEL, WHEEL]) {
        const x = v.x - Math.sin(going) * s;
        const z = v.z + Math.cos(going) * s;
        if (wetNow) this.wet.add(x, z, going, 0.1 + wheel.soak * 0.16, 3.4);
        else this.scuff.add(x, z, going, 0.17, 2.6);
      }
    }
    this.wet.update(dt);
    this.scuff.update(dt);
  }
}

/** The stretch of rim beside a vacuum lights up as it nears the edge: a warning for one, a chance for the other. */
export class RimGlow {
  private mesh: THREE.Mesh;
  private material: THREE.MeshBasicMaterial;
  private shown = 0;

  constructor(private kit: Kit, scene: THREE.Scene, color: number) {
    this.material = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(1.5), transparent: true, opacity: 0, depthWrite: false });
    this.mesh = new THREE.Mesh(new THREE.RingGeometry(TABLE - 0.33, TABLE - 0.14, 48, 1, -0.42, 0.84).rotateX(-Math.PI / 2), this.material);
    this.mesh.position.y = 0.02;
    this.mesh.renderOrder = 2;
    this.mesh.visible = false;
    scene.add(this.mesh);
  }

  update(dt: number, v: Vac, live: boolean, time: number): void {
    const out = fromMiddle(v);
    const want = live && !v.off ? Math.max(0, Math.min(1, (out - (TABLE - 2.5)) / 1.8)) : 0;
    this.shown += (want - this.shown) * Math.min(1, dt * 14);
    this.mesh.visible = this.shown > 0.02;
    if (!this.mesh.visible) return;
    if (out > 0.5) this.mesh.rotation.y = -Math.atan2(v.z, v.x);
    const pulse = this.shown > 0.65 && !this.kit.reducedMotion ? 0.75 + 0.25 * Math.sin(time * 16) : 1;
    this.material.opacity = this.shown * 0.95 * pulse;
  }
}

const RING_POINTS = 96;

/** A circle about the middle that runs through a vacuum: the smaller of the two wins when the clock runs out. */
export class ReachRing {
  private mesh: THREE.Mesh;
  private material: THREE.MeshBasicMaterial;
  private points: THREE.BufferAttribute;
  private shown = 0;

  constructor(scene: THREE.Scene, color: number) {
    const geometry = new THREE.BufferGeometry();
    this.points = new THREE.BufferAttribute(new Float32Array((RING_POINTS + 1) * 6), 3);
    geometry.setAttribute('position', this.points);
    const index: number[] = [];
    for (let i = 0; i < RING_POINTS; i += 1) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    geometry.setIndex(index);
    this.material = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
    this.mesh = new THREE.Mesh(geometry, this.material);
    this.mesh.position.y = 0.062;
    this.mesh.renderOrder = 2;
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    scene.add(this.mesh);
  }

  update(dt: number, v: Vac, show: boolean, nearer: boolean): void {
    this.shown += ((show && !v.off ? 1 : 0) - this.shown) * Math.min(1, dt * 8);
    this.mesh.visible = this.shown > 0.02;
    if (!this.mesh.visible) return;
    const radius = Math.min(TABLE - 0.55, fromMiddle(v));
    const half = nearer ? 0.075 : 0.045;
    for (let i = 0; i <= RING_POINTS; i += 1) {
      const a = (i / RING_POINTS) * Math.PI * 2;
      this.points.setXYZ(i * 2, Math.cos(a) * Math.max(0, radius - half), 0, Math.sin(a) * Math.max(0, radius - half));
      this.points.setXYZ(i * 2 + 1, Math.cos(a) * (radius + half), 0, Math.sin(a) * (radius + half));
    }
    this.points.needsUpdate = true;
    this.material.opacity = this.shown * (nearer ? 0.95 : 0.75);
  }
}

/** One lamp that jumps to wherever something just happened and dies away. */
export class HitLight {
  private lamp = new THREE.PointLight(0xffffff, 0, 11, 1.5);

  constructor(private kit: Kit, scene: THREE.Scene) {
    this.lamp.position.y = 2.2;
    scene.add(this.lamp);
  }

  flash(x: number, z: number, color: number, strength: number): void {
    // Less motion also means no flashes: the ring and the bits still answer the hit.
    if (this.kit.reducedMotion) return;
    this.lamp.color.set(color);
    this.lamp.position.x = x;
    this.lamp.position.z = z;
    this.lamp.intensity = Math.max(this.lamp.intensity, 5 + strength * 24);
  }

  update(dt: number): void {
    this.lamp.intensity = this.lamp.intensity < 0.05 ? 0 : this.lamp.intensity * Math.exp(-dt * 8);
  }
}
