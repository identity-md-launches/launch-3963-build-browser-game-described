// A robot vacuum dressed for sumo: shell, bumper, light ring, eyes, spinning
// brushes, a cloth belt and a topknot. Built facing along +x, one unit in radius.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Kit } from '../platform/kit/types';
import { fuse, type Piece } from './fuse';
import { grain, weave } from './textures';
import type { Vac } from './vac';

export interface Look { shell: number; trim: number; light: number; belt: number; fierce: boolean }

export const YOUR_LOOK: Look = { shell: 0xe9e4d6, trim: 0x23ab9a, light: 0x35f0d4, belt: 0x23ab9a, fierce: false };
export const GRIT_LOOK: Look = { shell: 0x2f2b30, trim: 0xd9412a, light: 0xff4a2c, belt: 0xd9412a, fierce: true };

export interface VacuumModel {
  group: THREE.Group;
  update(dt: number, v: Vac, foe: Vac, time: number): void;
}

export function buildVacuum(kit: Kit, look: Look): VacuumModel {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  const speckle = grain(kit);
  const cloth = weave(kit);
  cloth.map.repeat.set(14, 1);
  cloth.bump.repeat.set(14, 1);
  const shiny = (color: number, roughness: number): THREE.MeshPhysicalMaterial =>
    new THREE.MeshPhysicalMaterial({ color, roughness, clearcoat: 0.7, clearcoatRoughness: 0.2, map: speckle.map, bumpMap: speckle.bump, bumpScale: 0.25 });
  const shell = shiny(look.shell, 0.38);
  const trim = shiny(look.trim, 0.32);
  const rubber = new THREE.MeshStandardMaterial({ color: 0x1d1d20, roughness: 0.85, map: speckle.map, bumpMap: speckle.bump });
  const belt = new THREE.MeshStandardMaterial({ color: look.belt, roughness: 0.95, map: cloth.map, bumpMap: cloth.bump, bumpScale: 4 });
  // The parts that never move against the body are made one mesh for each material at the end.
  const fixed: Piece[] = [];
  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D = body, moves = parent !== body): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    if (!moves) fixed.push({ mesh, geometry, material });
    return mesh;
  };

  add(new THREE.CylinderGeometry(0.9, 0.86, 0.14, 48), rubber, 0, 0.13, 0);
  const side: THREE.Vector2[] = [
    new THREE.Vector2(0.88, 0.14), new THREE.Vector2(0.95, 0.2), new THREE.Vector2(0.95, 0.44), new THREE.Vector2(0.92, 0.51),
    new THREE.Vector2(0.85, 0.55), new THREE.Vector2(0.72, 0.565), new THREE.Vector2(0.7, 0.545), new THREE.Vector2(0.001, 0.56),
  ];
  add(new THREE.LatheGeometry(side, 72), shell, 0, 0, 0);
  // The bumper covers the front half and moves back a little when it is hit.
  const lip: THREE.Vector2[] = [
    new THREE.Vector2(0.95, 0.15), new THREE.Vector2(1.01, 0.2), new THREE.Vector2(1.01, 0.42), new THREE.Vector2(0.95, 0.48),
  ];
  const bumper = add(new THREE.LatheGeometry(lip, 48, Math.PI * 0.02, Math.PI * 0.96), trim, 0, 0, 0, body, true);
  // The belt runs round the back, where the bumper does not, and is tied in a knot.
  const sash: THREE.Vector2[] = [new THREE.Vector2(0.955, 0.22), new THREE.Vector2(0.99, 0.26), new THREE.Vector2(0.99, 0.4), new THREE.Vector2(0.955, 0.44)];
  add(new THREE.LatheGeometry(sash, 40, Math.PI * 1.02, Math.PI * 0.96), belt, 0, 0, 0);
  add(new RoundedBoxGeometry(0.2, 0.24, 0.34, 2, 0.07), belt, -0.99, 0.34, 0);
  const tails: THREE.Mesh[] = [];
  for (const z of [-0.12, 0.12]) {
    const tail = add(new RoundedBoxGeometry(0.42, 0.05, 0.15, 2, 0.02), belt, -1.24, 0.24, z * 1.5, body, true);
    tail.rotation.y = z * 1.4;
    tail.rotation.z = 0.35;
    tails.push(tail);
  }

  const glow = new THREE.Color(look.light);
  const ringMaterial = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: glow, emissiveIntensity: 1, roughness: 0.4 });
  const ring = add(new THREE.TorusGeometry(0.75, 0.032, 10, 72), ringMaterial, 0, 0.565, 0);
  ring.rotation.x = Math.PI / 2;
  ring.castShadow = false;

  add(new THREE.CylinderGeometry(0.3, 0.33, 0.13, 36), trim, -0.16, 0.62, 0);
  const cap = add(new THREE.CylinderGeometry(0.25, 0.28, 0.06, 36), shell, -0.16, 0.71, 0);
  cap.receiveShadow = false;
  const hair = new THREE.MeshStandardMaterial({ color: 0x17130f, roughness: 0.55, map: speckle.map, bumpMap: speckle.bump });
  const bun = new THREE.Group();
  bun.position.set(-0.16, 0.74, 0);
  body.add(bun);
  add(new THREE.CylinderGeometry(0.09, 0.13, 0.12, 16), hair, 0, 0.04, 0, bun);
  add(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 16), belt, 0, 0.1, 0, bun);
  const knot = add(new THREE.SphereGeometry(0.15, 18, 12), hair, 0.05, 0.2, 0, bun);
  knot.scale.set(1.35, 0.75, 0.85);

  // Eyes on the top deck, so that which way it faces reads from above.
  const eyeMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff2d8, emissiveIntensity: 0.55, roughness: 0.25 });
  const pupilMaterial = new THREE.MeshStandardMaterial({ color: 0x120f0e, roughness: 0.2 });
  const eyes: THREE.Group[] = [];
  // A dark visor behind them, so that they read on a pale shell as well as on a dark one.
  const visor = add(new RoundedBoxGeometry(0.4, 0.05, 0.98, 4, 0.024), rubber, 0.45, 0.555, 0);
  visor.receiveShadow = false;
  for (const z of [-0.25, 0.25]) {
    const eye = new THREE.Group();
    eye.position.set(0.44, 0.585, z);
    const white = add(new THREE.SphereGeometry(0.175, 22, 14), eyeMaterial, 0, 0, 0, eye);
    white.scale.y = 0.45;
    const pupil = add(new THREE.SphereGeometry(0.095, 16, 12), pupilMaterial, 0.05, 0.055, 0, eye);
    pupil.scale.y = 0.4;
    pupil.name = 'pupil';
    if (look.fierce) {
      const brow = add(new RoundedBoxGeometry(0.1, 0.07, 0.42, 2, 0.03), trim, 0.13, 0.1, 0, eye);
      brow.rotation.y = z > 0 ? 0.5 : -0.5;
      brow.position.x = 0.14;
    }
    body.add(eye);
    eyes.push(eye);
  }
  add(new THREE.CylinderGeometry(0.075, 0.075, 0.03, 20), trim, -0.62, 0.565, 0);

  const brushes: THREE.Group[] = [];
  for (const z of [-0.62, 0.62]) {
    const brush = new THREE.Group();
    const arms: Piece[] = [];
    brush.position.set(0.6, 0.07, z);
    for (let i = 0; i < 3; i += 1) {
      const arm = new THREE.Group();
      arm.rotation.y = (i / 3) * Math.PI * 2;
      const bristle = new RoundedBoxGeometry(0.44, 0.02, 0.07, 1, 0.008);
      arms.push({ mesh: add(bristle, rubber, 0.24, 0, 0, arm), geometry: bristle, material: rubber });
      brush.add(arm);
    }
    fuse(brush, arms);
    body.add(brush);
    brushes.push(brush);
  }

  fuse(body, fixed);

  let hit = 0;
  let lastStun = 0;
  let glint = 0;
  const lean = new THREE.Vector2();
  const turn = new THREE.Quaternion();
  const tip = new THREE.Quaternion();
  const axis = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);

  return {
    group,
    update(dt, v, foe, time) {
      if (v.stun > lastStun + 0.05) hit = 1;
      lastStun = v.stun;
      hit = Math.max(0, hit - dt * 5);
      const speed = Math.hypot(v.vx, v.vz);
      group.position.set(v.x, v.y, v.z);
      turn.setFromAxisAngle(up, -v.heading);
      if (v.tilt > 0) {
        // Over the edge it rolls outward, about the line of the rim.
        const out = Math.hypot(v.x, v.z) || 1;
        axis.set(v.z / out, 0, -v.x / out);
        tip.setFromAxisAngle(axis, v.tilt);
        group.quaternion.copy(tip).multiply(turn);
      } else group.quaternion.copy(turn);

      // Weight: it leans back as it charges, dips forward as it launches, shivers at full charge.
      const forward = v.vx * Math.cos(v.heading) + v.vz * Math.sin(v.heading);
      const across = -v.vx * Math.sin(v.heading) + v.vz * Math.cos(v.heading);
      lean.x += ((v.charge * 0.13 - Math.min(0.12, Math.max(-0.12, forward * 0.008))) - lean.x) * Math.min(1, dt * 14);
      lean.y += (Math.min(0.12, Math.max(-0.12, across * 0.012)) - lean.y) * Math.min(1, dt * 14);
      const shiver = kit.reducedMotion ? 0 : v.charge * v.charge * 0.022;
      body.rotation.set(-lean.y, Math.sin(time * 61) * shiver, lean.x);
      body.position.set(-v.charge * 0.1 + Math.sin(time * 83) * shiver, Math.abs(lean.x) * 0.45 + Math.abs(lean.y) * 0.4, 0);
      bumper.position.x = -hit * 0.07;
      bun.rotation.z = -forward * 0.022 + hit * 0.5;
      bun.rotation.x = across * 0.022;
      for (let i = 0; i < 2; i += 1) {
        brushes[i].rotation.y += dt * (v.off ? 4 : 9 + speed * 1.4) * (i === 0 ? 1 : -1);
        tails[i].rotation.y = (i === 0 ? -0.2 : 0.2) + Math.sin(time * (6 + speed) + i * 2) * (0.08 + Math.min(0.3, speed * 0.03));
      }

      // Eyes: they follow the other one, narrow while charging and blink now and then.
      const look1 = Math.atan2(foe.z - v.z, foe.x - v.x) - v.heading;
      const blink = Math.sin(time * 0.9 + (look.fierce ? 2 : 0)) > 0.992 ? 0.15 : 1;
      const open = v.off ? 1.35 : v.stun > 0 ? 1.25 : 1 - v.charge * 0.45;
      for (const eye of eyes) {
        eye.scale.set(open * blink, 1, 1 + (v.off ? 0.25 : 0));
        const pupil = eye.getObjectByName('pupil');
        if (pupil) pupil.position.set(0.025 + Math.cos(look1) * 0.055, 0.055, Math.sin(look1) * 0.06);
      }

      const pulse = kit.reducedMotion ? 0.5 : 0.5 + 0.5 * Math.sin(time * (v.charge >= 1 ? 26 : 5));
      const want = v.off ? 0.15 + pulse * 0.5 : 0.9 + v.charge * 1.9 + (v.charge >= 1 ? pulse * 1.4 : 0) + (v.boost > 0 ? 0.8 + pulse * 0.6 : 0) + (v.dash > 0 ? 1.8 : 0);
      glint += (want - glint) * Math.min(1, dt * 16);
      ringMaterial.emissiveIntensity = glint;
      ringMaterial.emissive.copy(glow);
      if (v.boost > 0) ringMaterial.emissive.lerp(CRUMB_LIGHT, 0.65);
    },
  };
}

const CRUMB_LIGHT = new THREE.Color(0xffc23a);
