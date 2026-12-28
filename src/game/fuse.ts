// Still furniture is built from many small meshes. Here the ones that share a
// material become a single mesh, so the kitchen costs a few draws and not a hundred.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export interface Piece { mesh: THREE.Mesh; geometry: THREE.BufferGeometry; material: THREE.Material }

/** Merge pieces that never move against root into one mesh for each material, placed under root. */
export function fuse(root: THREE.Object3D, pieces: Piece[]): void {
  root.updateMatrixWorld(true);
  const home = root.matrixWorld.clone().invert();
  const groups = new Map<THREE.Material, Piece[]>();
  for (const piece of pieces) {
    const group = groups.get(piece.material);
    if (group) group.push(piece); else groups.set(piece.material, [piece]);
  }
  groups.forEach((group, material) => {
    if (group.length < 2) return;
    const parts = group.map((piece) => {
      const flat = piece.geometry.index ? piece.geometry.toNonIndexed() : piece.geometry.clone();
      return flat.applyMatrix4(home.clone().multiply(piece.mesh.matrixWorld));
    });
    const whole = mergeGeometries(parts);
    if (!whole) return;
    const mesh = new THREE.Mesh(whole, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    root.add(mesh);
    for (const piece of group) piece.mesh.removeFromParent();
  });
}
