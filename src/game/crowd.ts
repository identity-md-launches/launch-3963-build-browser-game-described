// The crowd: four things from the kitchen that took a chair for the bout. They
// follow it with their eyes, jump at a hit, and each has a trick of its own.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Kit } from '../platform/kit/types';
import { fuse, type Piece } from './fuse';
import { grain, softDot } from './textures';

/** Where the four chairs stand: the middle of the seat, and which way it is from the table. */
export interface Seat { x: number; z: number; angle: number }
export const SEAT_TOP = -2.47;

export interface Crowd {
  /** amount 0 to 1: how much there is to jump about. */
  cheer(amount: number): void;
  /** A round is over: toast up, lid up, steam out. */
  salute(): void;
  update(dt: number, time: number, x: number, z: number): void;
}

interface Fan { group: THREE.Group; body: THREE.Group; pupils: THREE.Group[]; hop: number; speed: number; keen: number; blink: number }

const PUFFS = 7;

export function buildCrowd(kit: Kit, scene: THREE.Scene, seats: Seat[]): Crowd {
  const speckle = grain(kit);
  const gloss = (color: number, roughness = 0.3, metalness = 0): THREE.MeshPhysicalMaterial =>
    new THREE.MeshPhysicalMaterial({ color, roughness, metalness, clearcoat: 0.6, clearcoatRoughness: 0.25, map: speckle.map, bumpMap: speckle.bump, bumpScale: 0.3 });
  const chrome = gloss(0xd5d8d8, 0.22, 0.85);
  const dark = gloss(0x241f1d, 0.55);
  const white = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff2d8, emissiveIntensity: 0.35, roughness: 0.25 });
  const eyeball = new THREE.SphereGeometry(0.3, 20, 14);
  const pupilShape = new THREE.SphereGeometry(0.155, 14, 10);
  const fans: Fan[] = [];

  /** Builds one fan. Every one looks along +x, which is toward the table. */
  const seat = (index: number, eyes: { x: number; y: number; gap: number }, make: (add: (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number, parent?: THREE.Object3D) => THREE.Mesh, body: THREE.Group) => void): void => {
    const place = seats[index];
    const group = new THREE.Group();
    group.position.set(place.x, SEAT_TOP, place.z);
    group.rotation.y = Math.PI - place.angle;
    const body = new THREE.Group();
    group.add(body);
    scene.add(group);
    const pieces: Piece[] = [];
    make((geometry, material, x, y, z, parent = body) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      if (parent === body) pieces.push({ mesh, geometry, material });
      return mesh;
    }, body);
    const pupils: THREE.Group[] = [];
    for (const side of [-1, 1]) {
      const eye = new THREE.Group();
      eye.position.set(eyes.x, eyes.y, eyes.gap * side);
      const ball = new THREE.Mesh(eyeball, white);
      ball.castShadow = true;
      const swivel = new THREE.Group();
      const pupil = new THREE.Mesh(pupilShape, dark);
      // Set high on the front, so that it is seen from above and from the front alike.
      pupil.position.set(0.17, 0.17, 0);
      swivel.add(pupil);
      eye.add(ball, swivel);
      body.add(eye);
      pupils.push(swivel);
    }
    group.updateMatrixWorld(true);
    fuse(body, pieces);
    fans.push({ group, body, pupils, hop: 0, speed: 0, keen: 0.75 + index * 0.13, blink: index * 1.7 });
  };

  // The two with the most to show sit at the back, where every view has them in sight.
  // ---- the toaster ---------------------------------------------------------------
  const toast: THREE.Group = new THREE.Group();
  let toastUp = 0;
  let toastSpeed = 0;
  seat(2, { x: 0.72, y: 1.75, gap: 0.42 }, (add, body) => {
    const shell = gloss(0xe7e0cc, 0.28);
    add(new RoundedBoxGeometry(1.5, 1.6, 2.4, 4, 0.34), shell, 0, 0.85, 0);
    add(new RoundedBoxGeometry(1.56, 0.26, 2.46, 2, 0.1), chrome, 0, 0.16, 0);
    add(new RoundedBoxGeometry(0.26, 0.06, 1.7, 1, 0.02), dark, -0.36, 1.65, 0);
    add(new RoundedBoxGeometry(0.26, 0.06, 1.7, 1, 0.02), dark, 0.16, 1.65, 0);
    add(new RoundedBoxGeometry(0.3, 0.14, 0.36, 2, 0.05), chrome, 0.1, 1.1, 1.3);
    const bread = gloss(0xc98a45, 0.9);
    const crust = gloss(0x8a5222, 0.9);
    for (const x of [-0.36, 0.16]) {
      add(new RoundedBoxGeometry(0.16, 1, 1.4, 3, 0.07), crust, x, 1.2, 0, toast);
      add(new RoundedBoxGeometry(0.18, 0.84, 1.22, 3, 0.07), bread, x, 1.2, 0, toast);
    }
    body.add(toast);
  });

  // ---- the teapot ----------------------------------------------------------------
  const lid = new THREE.Group();
  let lidUp = 0;
  let lidSpeed = 0;
  let spoutAt = new THREE.Vector3();
  seat(3, { x: 0.82, y: 1.5, gap: 0.4 }, (add, body) => {
    const enamel = gloss(0x2f8f86, 0.2);
    const cream = gloss(0xf1e6cc, 0.3);
    const profile: THREE.Vector2[] = [
      new THREE.Vector2(0.001, 0), new THREE.Vector2(0.75, 0), new THREE.Vector2(1.12, 0.42), new THREE.Vector2(1.2, 0.86),
      new THREE.Vector2(1, 1.34), new THREE.Vector2(0.62, 1.6), new THREE.Vector2(0.6, 1.66),
    ];
    add(new THREE.LatheGeometry(profile, 40), enamel, 0, 0, 0);
    add(new THREE.TorusGeometry(1.17, 0.05, 8, 44).rotateX(Math.PI / 2), cream, 0, 0.7, 0);
    const spout = add(new THREE.CylinderGeometry(0.15, 0.3, 1.25, 16), enamel, 0.1, 1.05, -1.45);
    spout.rotation.x = -0.75;
    const grip = add(new THREE.TorusGeometry(0.52, 0.12, 10, 24, Math.PI * 1.25), cream, 0, 0.9, 1.2);
    grip.rotation.set(0, Math.PI / 2, 0);
    grip.rotation.z = Math.PI * 1.35;
    add(new THREE.SphereGeometry(0.62, 28, 10, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.42, 1), enamel, 0, 1.64, 0, lid);
    add(new THREE.SphereGeometry(0.17, 16, 12), cream, 0, 1.98, 0, lid);
    body.add(lid);
    spoutAt = new THREE.Vector3(0.1, 1.55, -1.9);
  });

  // ---- a mug -----------------------------------------------------------------------
  seat(0, { x: 0.7, y: 1.62, gap: 0.38 }, (add) => {
    const glaze = gloss(0xd9653f, 0.28);
    const band = gloss(0xf4e7cb, 0.32);
    const cup: THREE.Vector2[] = [
      new THREE.Vector2(0.001, 0), new THREE.Vector2(0.86, 0), new THREE.Vector2(0.95, 0.1), new THREE.Vector2(0.95, 1.62),
      new THREE.Vector2(0.9, 1.68), new THREE.Vector2(0.82, 1.62), new THREE.Vector2(0.82, 1.3), new THREE.Vector2(0.001, 1.3),
    ];
    add(new THREE.LatheGeometry(cup, 40), glaze, 0, 0, 0);
    add(new THREE.CylinderGeometry(0.965, 0.965, 0.34, 40, 1, true), band, 0, 0.62, 0);
    add(new THREE.CylinderGeometry(0.82, 0.82, 0.04, 32), gloss(0x4a2613, 0.12), 0, 1.4, 0);
    add(new THREE.TorusGeometry(0.44, 0.13, 10, 24, Math.PI), glaze, 0, 0.85, 0.95).rotation.set(0, -Math.PI / 2, -Math.PI / 2);
  });

  // ---- pepper, with salt beside it ----------------------------------------------------
  seat(1, { x: 0.36, y: 1.62, gap: 0.3 }, (add) => {
    const wood = gloss(0x7b4426, 0.4);
    const pepper: THREE.Vector2[] = [
      new THREE.Vector2(0.001, 0), new THREE.Vector2(0.62, 0), new THREE.Vector2(0.6, 0.24), new THREE.Vector2(0.36, 0.7),
      new THREE.Vector2(0.5, 1.2), new THREE.Vector2(0.52, 1.6), new THREE.Vector2(0.34, 1.86), new THREE.Vector2(0.001, 1.95),
    ];
    add(new THREE.LatheGeometry(pepper, 32), wood, 0, 0, 0);
    add(new THREE.SphereGeometry(0.15, 14, 10), chrome, 0, 2.02, 0);
    const salt = gloss(0xf3eee0, 0.3);
    add(new THREE.CylinderGeometry(0.36, 0.5, 0.95, 28), salt, -0.1, 0.5, 1.15);
    add(new THREE.SphereGeometry(0.36, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), chrome, -0.1, 0.97, 1.15);
  });

  // ---- steam from the pot ------------------------------------------------------------
  const cloud = softDot(kit);
  const steam: Array<{ sprite: THREE.Sprite; material: THREE.SpriteMaterial; age: number }> = [];
  for (let i = 0; i < PUFFS; i += 1) {
    const material = new THREE.SpriteMaterial({ map: cloud, color: 0xfff4e2, transparent: true, opacity: 0, depthWrite: false });
    const sprite = new THREE.Sprite(material);
    sprite.visible = false;
    scene.add(sprite);
    steam.push({ sprite, material, age: 1 });
  }
  let nextPuff = 0;
  let puffIn = 1;
  let boil = 0;
  const from = new THREE.Vector3();

  return {
    cheer(amount) {
      for (const fan of fans) if (fan.hop <= 0.02) fan.speed = Math.max(fan.speed, (1.4 + amount * 3.6) * fan.keen * (0.8 + Math.random() * 0.4));
      boil = Math.max(boil, amount * 0.7);
      if (amount > 0.6) lidSpeed = Math.max(lidSpeed, 3 * amount);
    },
    salute() {
      for (const fan of fans) fan.speed = Math.max(fan.speed, 4.4 + Math.random() * 1.6);
      toastSpeed = 7.5;
      lidSpeed = 5;
      boil = 1.4;
    },
    update(dt, time, x, z) {
      const calm = kit.reducedMotion;
      for (let i = 0; i < fans.length; i += 1) {
        const fan = fans[i];
        fan.speed -= 17 * dt;
        fan.hop = Math.max(0, fan.hop + fan.speed * dt);
        if (fan.hop <= 0 && fan.speed < 0) fan.speed = 0;
        const air = calm ? 0 : fan.hop;
        // A stretch on the way up, a squash as it lands, and a slow sway while nothing happens.
        const stretch = calm ? 0 : Math.max(-0.12, Math.min(0.14, fan.speed * 0.022));
        fan.body.position.y = air;
        fan.body.scale.set(1 - stretch * 0.5, 1 + stretch, 1 - stretch * 0.5);
        fan.body.rotation.x = calm ? 0 : Math.sin(time * 1.5 + i * 1.9) * 0.035;
        // Eyes on the bout.
        const look = Math.atan2(z - fan.group.position.z, x - fan.group.position.x) + fan.group.rotation.y;
        const shut = Math.sin(time * 0.8 + fan.blink) > 0.993;
        for (const pupil of fan.pupils) {
          pupil.rotation.y = -Math.max(-0.9, Math.min(0.9, Math.atan2(Math.sin(look), Math.cos(look)))) * 1.3;
          pupil.scale.y = shut ? 0.2 : 1;
        }
      }
      toastSpeed -= 15 * dt;
      toastUp = Math.max(0, toastUp + toastSpeed * dt);
      if (toastUp <= 0) toastSpeed = Math.max(0, toastSpeed);
      toast.position.y = calm ? 0 : toastUp;
      lidSpeed -= 20 * dt;
      lidUp = Math.max(0, lidUp + lidSpeed * dt);
      if (lidUp <= 0) lidSpeed = Math.max(0, lidSpeed);
      lid.position.y = calm ? 0 : lidUp;

      boil = Math.max(0, boil - dt);
      puffIn -= dt * (boil > 0 ? 6 : 1);
      if (puffIn <= 0 && kit.quality !== 'low') {
        puffIn = 1.1;
        const puff = steam[nextPuff];
        nextPuff = (nextPuff + 1) % PUFFS;
        const pot = fans[1].body;
        pot.updateWorldMatrix(true, false);
        puff.sprite.position.copy(pot.localToWorld(from.copy(spoutAt)));
        puff.sprite.visible = true;
        puff.age = 0;
      }
      for (const puff of steam) {
        if (!puff.sprite.visible) continue;
        puff.age += dt / 1.8;
        puff.sprite.position.y += dt * 1.5;
        puff.sprite.position.x += dt * 0.25;
        puff.sprite.scale.setScalar(0.5 + puff.age * 1.9);
        puff.material.opacity = Math.min(1, puff.age * 6) * Math.max(0, 1 - puff.age) * 0.38;
        if (puff.age >= 1) puff.sprite.visible = false;
      }
    },
  };
}
