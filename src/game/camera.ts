// A fixed camera, high over the table and tipped a little toward the player.
// It stands as close as it can with the whole table inside the room it is given,
// so the same code frames a desktop, an upright phone and a phone on its side.
import * as THREE from 'three';
import type { Rect } from '../platform/kit/types';
import { TABLE } from './vac';

const TIP = 0.4;
const FOV = 34;
const RIM_POINTS = 24;

export class TableCamera {
  readonly camera = new THREE.PerspectiveCamera(FOV, 16 / 9, 1, 320);
  private probe = new THREE.PerspectiveCamera(FOV, 16 / 9, 1, 320);
  private now = new THREE.Vector3(0, 30, 0);
  private goal = new THREE.Vector3(0, 30, 0);
  private point = new THREE.Vector3();
  private fitted = '';
  private snap = true;
  private shake = 0;
  /** A lean toward the edge someone went over: how far in, and where. */
  private lean = 0;
  private leanFor = 0;
  private leanX = 0;
  private leanZ = 0;
  private shot = new THREE.Vector3();

  /** How far it stands from the table. */
  get distance(): number { return this.now.y; }

  /** The view changed size: take the new place at once instead of gliding to it. */
  resized(): void { this.fitted = ''; this.snap = true; this.leanFor = 0; this.lean = 0; }

  /** Someone went over the edge there: look that way for a moment. */
  watch(x: number, z: number): void { this.leanX = x; this.leanZ = z; this.leanFor = 1.5; }

  bump(amount: number): void { this.shake = Math.max(this.shake, amount); }

  update(dt: number, room: Rect, width: number, height: number, still: boolean): void {
    const frame = [room.left, room.top, room.right, room.bottom, width, height].join(' ');
    if (frame !== this.fitted) { this.fitted = frame; this.solve(room, width, height); }
    const k = this.snap ? 1 : 1 - Math.exp(-dt * 5);
    this.snap = false;
    this.now.lerp(this.goal, k);
    this.leanFor = still ? 0 : Math.max(0, this.leanFor - dt);
    this.lean += ((this.leanFor > 0 ? 1 : 0) - this.lean) * (1 - Math.exp(-dt * (this.leanFor > 0 ? 5 : 3)));
    if (still) this.lean = 0;
    const { now, lean } = this;
    this.stand(this.camera, this.shot.set(now.x + this.leanX * 0.1 * lean, now.y * (1 - 0.07 * lean), now.z + this.leanZ * 0.1 * lean));
    this.shake = still ? 0 : this.shake * Math.exp(-dt * 9);
    if (this.shake > 0.004) {
      this.camera.position.x += (Math.random() - 0.5) * this.shake;
      this.camera.position.z += (Math.random() - 0.5) * this.shake;
    }
  }

  /** shot: x and z of the point looked at, with the distance from it in y. */
  private stand(camera: THREE.PerspectiveCamera, shot: THREE.Vector3): void {
    camera.position.set(shot.x, Math.cos(TIP) * shot.y, shot.z + Math.sin(TIP) * shot.y);
    camera.lookAt(shot.x, 0, shot.z);
  }

  private solve(room: Rect, width: number, height: number): void {
    const probe = this.probe;
    probe.aspect = width / Math.max(1, height);
    probe.updateProjectionMatrix();
    const shot = this.goal;
    shot.set(0, 34, 0);
    const wide = Math.max(40, room.right - room.left);
    const tall = Math.max(40, room.bottom - room.top);
    const perHeight = 2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    for (let pass = 0; pass < 14; pass += 1) {
      this.stand(probe, shot);
      probe.updateMatrixWorld(true);
      let left = Infinity;
      let right = -Infinity;
      let top = Infinity;
      let bottom = -Infinity;
      for (let i = 0; i < RIM_POINTS; i += 1) {
        const a = (i / RIM_POINTS) * Math.PI * 2;
        this.point.set(Math.cos(a) * (TABLE + 0.15), 0.3, Math.sin(a) * (TABLE + 0.15)).project(probe);
        const x = (this.point.x * 0.5 + 0.5) * width;
        const y = (0.5 - this.point.y * 0.5) * height;
        left = Math.min(left, x); right = Math.max(right, x);
        top = Math.min(top, y); bottom = Math.max(bottom, y);
      }
      const unit = (perHeight * shot.y) / height;
      shot.x += ((left + right) / 2 - (room.left + room.right) / 2) * unit;
      shot.z += (((top + bottom) / 2 - (room.top + room.bottom) / 2) * unit) / Math.cos(TIP);
      shot.y *= Math.max((right - left) / wide, (bottom - top) / tall);
    }
  }
}
