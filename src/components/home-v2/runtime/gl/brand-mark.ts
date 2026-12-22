/**
 * gl/brandMark — the Piton mark (Kangal p: a python drawing a "p") as 3D geometry, for the chrome emblem.
 *
 * Source: piton-docs/logo/final/3b/piton-kangal-p.glb, compressed with
 *   gltfpack -i piton-kangal-p.glb -o public/v2/models/mark.glb -cc -kn -si 0.3 -vp 14
 */
import type { BufferGeometry, Vector3 } from "three";
import { loadGlbModel } from "@/components/home-v2/runtime/gl/triangle-grid";

/** Model height in world units, what the emblem's camera and effects are tuned to. */
const HEIGHT = 3.76;

export async function loadMarkModel(): Promise<{ parts: BufferGeometry[]; size: Vector3 }> {
  const { parts, size } = (await loadGlbModel("/v2/models/mark.glb")) as { parts: BufferGeometry[]; size: Vector3 };
  const scale = HEIGHT / size.y;
  parts.forEach((part) => {
    part.scale(scale, scale, scale);
    part.computeBoundingBox();
  });
  return { parts, size: size.multiplyScalar(scale) };
}
