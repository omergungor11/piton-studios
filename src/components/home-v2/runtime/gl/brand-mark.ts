/**
 * gl/brandMark — the Piton mark (a geometric "p": stem + disc) as 3D geometry.
 *
 * Built at runtime from the two shapes of `public/icons/mark-*.svg` (viewBox 0 0 89 103) with `ExtrudeGeometry`, with a
 * deep rounded bevel so it reads "inflated" under the chrome material, as the emblem model it replaces did. Returns
 * the same shape as `loadGlbModel` (gl/triangleGrid): `{ parts, size }`, parts centred on the model's middle, sorted
 * left to right, position + normal only.
 */
import { Box3, BufferAttribute, BufferGeometry, ExtrudeGeometry, Shape, Vector2, Vector3 } from "three";
import { mergeVertices, toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/** The mark's two halves, in SVG units (y down). */
export const MARK_POLYGONS: ReadonlyArray<ReadonlyArray<[number, number]>> = [
  // stem of the "p" (corners chamfered)
  [[11, 4], [27, 4], [30, 7], [30, 96], [27, 99], [11, 99], [8, 96], [8, 7]],
  // bowl of the "p" (a 48-gon disc)
  [[87.0, 38.0], [86.8, 41.5], [86.1, 45.0], [84.9, 48.3], [83.4, 51.5], [81.4, 54.4], [79.1, 57.1], [76.4, 59.4], [73.5, 61.4], [70.3, 62.9], [67.0, 64.1], [63.5, 64.8], [60.0, 65.0], [56.5, 64.8], [53.0, 64.1], [49.7, 62.9], [46.5, 61.4], [43.6, 59.4], [40.9, 57.1], [38.6, 54.4], [36.6, 51.5], [35.1, 48.3], [33.9, 45.0], [33.2, 41.5], [33.0, 38.0], [33.2, 34.5], [33.9, 31.0], [35.1, 27.7], [36.6, 24.5], [38.6, 21.6], [40.9, 18.9], [43.6, 16.6], [46.5, 14.6], [49.7, 13.1], [53.0, 11.9], [56.5, 11.2], [60.0, 11.0], [63.5, 11.2], [67.0, 11.9], [70.3, 13.1], [73.5, 14.6], [76.4, 16.6], [79.1, 18.9], [81.4, 21.6], [83.4, 24.5], [84.9, 27.7], [86.1, 31.0], [86.8, 34.5]],
];

/** Model height in world units (matches the emblem model it replaces: about 4 × 3.8 × 1). */
const HEIGHT = 3.76;
const DEPTH = 0.46;
const BEVEL_THICKNESS = 0.24;
const BEVEL_SIZE = 0.085;
const BEVEL_SEGMENTS = 10;
/** Neighbouring faces closer than this are shaded smooth (the bevel's rounds), sharper ones keep their edge. */
const CREASE = (32 * Math.PI) / 180;

function strip(geometry: BufferGeometry): BufferGeometry {
  const out = new BufferGeometry();
  for (const name of ["position", "normal"]) {
    const attribute = geometry.getAttribute(name);
    if (attribute) out.setAttribute(name, new BufferAttribute(new Float32Array(attribute.array as ArrayLike<number>), 3));
  }
  if (geometry.index) out.setIndex(geometry.index.clone());
  return out;
}

export function buildMarkModel(): { parts: BufferGeometry[]; size: Vector3 } {
  const scale = HEIGHT / 102;
  const parts = MARK_POLYGONS.map((polygon) => {
    // SVG y runs down, three's up (ExtrudeGeometry fixes the winding itself).
    const shape = new Shape(polygon.map(([x, y]) => new Vector2(x * scale, -y * scale)));
    const extruded = new ExtrudeGeometry(shape, {
      depth: DEPTH,
      bevelEnabled: true,
      bevelThickness: BEVEL_THICKNESS,
      bevelSize: BEVEL_SIZE,
      bevelSegments: BEVEL_SEGMENTS,
      curveSegments: 1,
    });
    extruded.deleteAttribute("uv");
    const creased = toCreasedNormals(mergeVertices(extruded), CREASE);
    extruded.dispose();
    return creased;
  });
  const box = new Box3();
  parts.forEach((part) => {
    part.computeBoundingBox();
    box.union(part.boundingBox!);
  });
  const centre = box.getCenter(new Vector3());
  const result = parts.map((part) => {
    part.translate(-centre.x, -centre.y, -centre.z);
    const clean = strip(part);
    part.dispose();
    clean.computeBoundingBox();
    return clean;
  });
  result.sort((a, b) => a.boundingBox!.min.x - b.boundingBox!.min.x);
  return { parts: result, size: box.getSize(new Vector3()) };
}

/** Same contract as `loadGlbModel(url)`, so callers swap one for the other. */
export const loadMarkModel = (): Promise<{ parts: BufferGeometry[]; size: Vector3 }> =>
  Promise.resolve().then(buildMarkModel);
