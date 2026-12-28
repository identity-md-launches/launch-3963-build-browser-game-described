// The place: a round table on a rug, in a warm kitchen in the evening.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Kit } from '../platform/kit/types';
import { SEAT_TOP, buildCrowd, type Crowd, type Seat } from './crowd';
import { fuse, type Piece } from './fuse';
import { floorTiles, grain, seeded, tableTop, weave, type Surface } from './textures';
import { FLOOR, TABLE } from './vac';

export interface Kitchen {
  crowd: Crowd;
  update(time: number): void;
  /** Shadows to suit the quality setting: none on low, a finer map on high. */
  shade(quality: Kit['quality']): void;
}

const CHAIR_AT = 12.6;

/** One environment for everything, so every glossy surface reflects the same room. */
export function reflections(kit: Kit): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(kit.renderer);
  const texture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  return texture;
}

function tiled(surface: Surface, x: number, y: number): Surface {
  const map = surface.map.clone();
  const bump = surface.bump.clone();
  map.repeat.set(x, y);
  bump.repeat.set(x, y);
  return { map, bump };
}

export function buildKitchen(kit: Kit, scene: THREE.Scene): Kitchen {
  const plastic = grain(kit);
  const cloth = weave(kit);
  const paint = (color: number, roughness: number, metalness = 0): THREE.MeshStandardMaterial =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness, map: plastic.map, bumpMap: plastic.bump, bumpScale: 0.6 });
  // What never moves is gathered here and made into a few meshes at the end.
  const room = new THREE.Group();
  scene.add(room);
  const pieces: Piece[] = [];
  const put = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D = room, still = true): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    if (still) pieces.push({ mesh, geometry, material });
    return mesh;
  };

  // ---- floor and rug -------------------------------------------------------
  const tiles = tiled(floorTiles(kit), 40, 40);
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(320, 320).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: 0xb4aaa2, map: tiles.map, bumpMap: tiles.bump, bumpScale: 3, roughness: 0.55 }),
  );
  floor.position.y = FLOOR;
  floor.receiveShadow = true;
  scene.add(floor);
  const rugCloth = tiled(cloth, 16, 16);
  const rugBands: Array<[number, number, number]> = [[12.4, 0x8c3b2e, 0.1], [11.5, 0xe0c391, 0.13], [11, 0x3f6468, 0.16], [8.6, 0xe0c391, 0.19], [8.2, 0x8c3b2e, 0.22]];
  for (const [radius, color, lift] of rugBands) {
    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius + 0.05, 0.12, 72),
      new THREE.MeshStandardMaterial({ color, roughness: 0.96, map: rugCloth.map, bumpMap: rugCloth.bump, bumpScale: 4 }),
    );
    band.position.y = FLOOR + lift - 0.05;
    band.receiveShadow = true;
    scene.add(band);
  }

  // ---- the table -----------------------------------------------------------
  const top = tableTop(kit);
  const board = new THREE.Mesh(
    new THREE.CircleGeometry(TABLE - 0.16, 128).rotateX(-Math.PI / 2),
    new THREE.MeshPhysicalMaterial({ map: top.map, bumpMap: top.bump, bumpScale: 1.4, roughness: 0.44, clearcoat: 0.35, clearcoatRoughness: 0.3 }),
  );
  board.receiveShadow = true;
  scene.add(board);
  const rimWood = tiled(top, 6, 0.06);
  const profile: THREE.Vector2[] = [
    new THREE.Vector2(TABLE - 0.18, -0.001), new THREE.Vector2(TABLE - 0.06, -0.03), new THREE.Vector2(TABLE, -0.13),
    new THREE.Vector2(TABLE, -0.42), new THREE.Vector2(TABLE - 0.12, -0.56), new THREE.Vector2(TABLE - 0.9, -0.62), new THREE.Vector2(0.5, -0.62),
  ];
  const rim = put(new THREE.LatheGeometry(profile, 128), new THREE.MeshStandardMaterial({ color: 0xb87a48, map: rimWood.map, bumpMap: rimWood.bump, roughness: 0.5, side: THREE.DoubleSide }), 0, 0, 0);
  rim.receiveShadow = true;
  // The straw rope of a sumo ring, laid just inside the edge.
  const rope = tiled(cloth, 90, 1);
  const straw = new THREE.Mesh(
    new THREE.TorusGeometry(TABLE - 0.42, 0.085, 10, 160).rotateX(Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: 0xe8c983, roughness: 0.92, map: rope.map, bumpMap: rope.bump, bumpScale: 5 }),
  );
  straw.scale.y = 0.55;
  straw.receiveShadow = true;
  scene.add(straw);
  const leg = paint(0x7a4524, 0.6);
  put(new THREE.CylinderGeometry(0.8, 1.2, 5.4, 24), leg, 0, FLOOR + 3.2, 0);
  put(new THREE.CylinderGeometry(3, 3.4, 0.5, 40), leg, 0, FLOOR + 0.5, 0);

  // ---- four chairs, pulled back for the bout ---------------------------------
  const seatWood = paint(0x9a5f34, 0.55);
  const cushions = [0xd9a441, 0x4f8a86, 0xc65b45, 0xe6d7b5];
  const seatCloth = tiled(cloth, 3, 3);
  const seats: Seat[] = [];
  cushions.forEach((color, i) => {
    const angle = Math.PI / 4 + (i * Math.PI) / 2 + (i % 2 === 0 ? 0.13 : -0.1);
    const chair = new THREE.Group();
    chair.position.set(Math.cos(angle) * CHAIR_AT, 0, Math.sin(angle) * CHAIR_AT);
    seats.push({ x: chair.position.x, z: chair.position.z, angle });
    chair.rotation.y = -angle + (i % 2 === 0 ? 0.18 : -0.22);
    put(new THREE.CylinderGeometry(2.1, 1.95, 0.35, 36), seatWood, 0, -3, 0, chair);
    const cushion = put(new THREE.SphereGeometry(1.85, 32, 16), new THREE.MeshStandardMaterial({ color, roughness: 0.94, map: seatCloth.map, bumpMap: seatCloth.bump, bumpScale: 3 }), 0, SEAT_TOP - 0.28, 0, chair);
    cushion.scale.y = 0.17;
    for (let k = 0; k < 4; k += 1) {
      const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
      put(new THREE.CylinderGeometry(0.16, 0.12, 3.4, 10), seatWood, Math.cos(a) * 1.5, FLOOR + 1.7, Math.sin(a) * 1.5, chair);
    }
    for (let k = -2; k <= 2; k += 1) put(new THREE.CylinderGeometry(0.09, 0.09, 2.8, 8), seatWood, 1.85 - Math.abs(k) * 0.09, -1.6, k * 0.6, chair);
    const back = put(new THREE.TorusGeometry(2, 0.17, 10, 28, 1.7), seatWood, -0.1, -0.2, 0, chair);
    back.rotation.x = Math.PI / 2;
    back.rotation.z = -0.85;
    room.add(chair);
  });

  // ---- counters along the back and the left ----------------------------------
  const cabinet = paint(0xe9dcc0, 0.6);
  const stone = new THREE.MeshPhysicalMaterial({ color: 0x4c5754, roughness: 0.5, clearcoat: 0.2, map: plastic.map, bumpMap: plastic.bump, bumpScale: 0.3 });
  const steel = paint(0xc7ccd0, 0.28, 0.9);
  const iron = paint(0x24272a, 0.5, 0.4);
  const enamel = paint(0xc65b45, 0.25);
  put(new RoundedBoxGeometry(60, 4.6, 5, 3, 0.15), cabinet, 0, FLOOR + 2.3, -21.5);
  put(new RoundedBoxGeometry(60.4, 0.35, 5.5, 3, 0.12), stone, 0, FLOOR + 4.75, -21.4);
  put(new RoundedBoxGeometry(5, 4.6, 40, 3, 0.15), cabinet, -24, FLOOR + 2.3, 2);
  put(new RoundedBoxGeometry(5.5, 0.35, 40.4, 3, 0.12), stone, -23.9, FLOOR + 4.75, 2);
  const counterY = FLOOR + 4.93;
  put(new RoundedBoxGeometry(6, 0.12, 4.2, 2, 0.05), iron, 7, counterY + 0.05, -21.3);
  for (let i = 0; i < 4; i += 1) {
    const ring = put(new THREE.TorusGeometry(0.72, 0.09, 8, 28), iron, 5.5 + (i % 2) * 3, counterY + 0.2, -22.3 + Math.floor(i / 2) * 2);
    ring.rotation.x = Math.PI / 2;
  }
  // A kettle on the hob, a pan beside it, a board with a loaf that explains the crumbs.
  put(new THREE.SphereGeometry(0.95, 28, 18), enamel, 5.5, counterY + 0.95, -20.3);
  put(new THREE.SphereGeometry(0.18, 12, 8), iron, 5.5, counterY + 1.95, -20.3);
  const spout = put(new THREE.CylinderGeometry(0.14, 0.24, 1, 12), enamel, 6.35, counterY + 1.2, -19.9);
  spout.rotation.z = -0.9;
  const pan = put(new THREE.CylinderGeometry(1.05, 0.9, 0.34, 32), steel, 8.5, counterY + 0.4, -22.3);
  pan.rotation.y = 0.4;
  put(new RoundedBoxGeometry(0.3, 0.14, 2, 2, 0.05), iron, 8.9, counterY + 0.5, -20.6);
  put(new RoundedBoxGeometry(4.6, 0.24, 2.9, 3, 0.1), paint(0xb67a45, 0.7), -3, counterY + 0.12, -21.2);
  const crust = paint(0xb5702f, 0.85);
  const loaf = put(new THREE.CapsuleGeometry(0.72, 1.6, 8, 20), crust, -3.5, counterY + 0.8, -21.3);
  loaf.rotation.z = Math.PI / 2;
  put(new THREE.CylinderGeometry(0.66, 0.66, 0.22, 24), crust, -1.7, counterY + 0.34, -20.8);
  put(new RoundedBoxGeometry(5, 0.2, 3.6, 3, 0.1), steel, -12, counterY + 0.02, -21.4);
  put(new RoundedBoxGeometry(4.4, 0.24, 3, 3, 0.1), iron, -12, counterY + 0.04, -21.4);
  const tap = put(new THREE.TorusGeometry(0.75, 0.11, 10, 20, Math.PI), steel, -12, counterY + 0.8, -22.6);
  tap.rotation.y = Math.PI / 2;

  // ---- on the floor: two docks in the vacuums' colours, a bowl, a plant --------
  const dock = (x: number, z: number, turn: number, color: number): void => {
    const group = new THREE.Group();
    group.position.set(x, FLOOR, z);
    group.rotation.y = turn;
    put(new RoundedBoxGeometry(2.2, 0.16, 2, 2, 0.06), iron, 0, 0.1, 0, group);
    put(new RoundedBoxGeometry(2.2, 1.6, 0.6, 3, 0.18), paint(color, 0.35), 0, 0.85, -0.9, group);
    room.add(group);
  };
  dock(-19.6, -4, Math.PI / 2, 0x35b8a6);
  dock(-19.6, 1, Math.PI / 2, 0xd9482f);
  put(new THREE.CylinderGeometry(1.1, 1.35, 0.55, 32), enamel, 17.4, FLOOR + 0.3, -4.4);
  put(new THREE.CylinderGeometry(0.88, 0.88, 0.1, 28), paint(0x7b5234, 0.95), 17.4, FLOOR + 0.56, -4.4);
  const random = seeded(5);
  const pot = new THREE.Group();
  pot.position.set(18.6, FLOOR, 5.5);
  put(new THREE.CylinderGeometry(1.7, 1.25, 2.4, 28), paint(0xc9744f, 0.85), 0, 1.2, 0, pot);
  put(new THREE.CylinderGeometry(1.5, 1.5, 0.1, 24), paint(0x3a2a1d, 1), 0, 2.36, 0, pot);
  const leafMaterial = new THREE.MeshStandardMaterial({ color: 0x4c8a4a, roughness: 0.6, map: plastic.map, bumpMap: plastic.bump, side: THREE.DoubleSide });
  const leafShape = new THREE.SphereGeometry(1, 14, 8);
  const leaves: THREE.Group[] = [];
  for (let i = 0; i < 15; i += 1) {
    const stem = new THREE.Group();
    stem.position.y = 2.5 + random() * 0.6;
    stem.rotation.y = i * 2.4;
    const leaf = put(leafShape, leafMaterial, 1.5, 0.9 + random() * 1.3, 0, stem, false);
    leaf.scale.set(1.25 + random() * 0.5, 0.08, 0.5);
    leaf.rotation.z = 0.25 - random() * 0.6;
    pot.add(stem);
    leaves.push(stem);
  }
  room.add(pot);
  fuse(room, pieces);

  // ---- light: evening sun through the window, a lamp over the table ------------
  scene.add(new THREE.HemisphereLight(0xffeed6, 0x40352c, 0.5));
  const sun = new THREE.DirectionalLight(0xffd2a0, 1.75);
  sun.position.set(-17, 21, -13);
  const shade = (quality: Kit['quality']): void => {
    sun.castShadow = quality !== 'low';
    const detail = quality === 'high' ? 2048 : 1024;
    if (sun.shadow.mapSize.x === detail) return;
    sun.shadow.mapSize.set(detail, detail);
    // The old map is made again at the new size on the next frame.
    if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
  };
  shade(kit.quality);
  sun.shadow.camera.left = -27; sun.shadow.camera.right = 27;
  sun.shadow.camera.top = 27; sun.shadow.camera.bottom = -27;
  sun.shadow.camera.near = 4; sun.shadow.camera.far = 60;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  sun.shadow.radius = 4;
  scene.add(sun, sun.target);
  const lamp = new THREE.SpotLight(0xffe0b2, 330, 50, 0.44, 0.8, 1.75);
  // Hung toward the player, so that its reflection falls off the near edge and not on the table.
  lamp.position.set(3, 19, 12);
  scene.add(lamp, lamp.target);

  // The window: nobody sees the wall, only the shape of the light that comes through it. One wide pane
  // lights the whole table, and two narrow ones lay bars of light on the floor beside it.
  const wall = new THREE.Shape([new THREE.Vector2(-60, -60), new THREE.Vector2(60, -60), new THREE.Vector2(60, 60), new THREE.Vector2(-60, 60)]);
  for (const [left, right] of [[-20, -11.2], [-10.4, 10.4], [11.2, 20]]) {
    for (const [low, high] of [[-14, 9.6], [10.4, 17]]) {
      wall.holes.push(new THREE.Path([new THREE.Vector2(left, low), new THREE.Vector2(left, high), new THREE.Vector2(right, high), new THREE.Vector2(right, low)]));
    }
  }
  const pane = new THREE.Mesh(new THREE.ShapeGeometry(wall), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide }));
  pane.castShadow = true;
  pane.position.copy(sun.position).multiplyScalar(0.74);
  pane.lookAt(sun.position);
  scene.add(pane);

  return {
    crowd: buildCrowd(kit, scene, seats),
    shade,
    update(time) {
      leaves.forEach((stem, i) => { stem.rotation.z = Math.sin(time * 0.7 + i) * 0.03; });
    },
  };
}
