// 3B: yılan işaretleri değişken çaplı gerçek tüp; diğerleri SVG şeklinden kabartma (extrude). Malzeme: sitenin krom dili.
import * as THREE from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const S = 0.02; // 100 birimlik çizim alanı → 2 birim
const chrome = () => new THREE.MeshPhysicalMaterial({ color: 0xe9e9ec, metalness: 1, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.08 });

function tubeMesh({ pts, w, sphere, head, mesh, eye }) {
  const v = pts.map(([x, y, z]) => new THREE.Vector3((x - 50) * S, (50 - y) * S, -(z || 0) * S));
  const curve = new THREE.CatmullRomCurve3(v, false, "centripetal");
  const segs = pts.length * 2, radial = 32;
  const geo = new THREE.TubeGeometry(curve, segs, 1, radial, false);
  const pos = geo.attributes.position;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs, c = curve.getPointAt(t), r = Math.max(0.0005, (w(t) / 2) * S);
    for (let j = 0; j <= radial; j++) {
      const k = i * (radial + 1) + j;
      pos.setXYZ(k, c.x + (pos.getX(k) - c.x) * r, c.y + (pos.getY(k) - c.y) * r, c.z + (pos.getZ(k) - c.z) * r);
    }
  }
  geo.computeVertexNormals();
  const g = new THREE.Group(), m = chrome();
  if (mesh) {
    // Sitenin ağ dili: düz gölgeli üçgen yüzler + ince tel kafes
    m.flatShading = true; m.roughness = 0.34; m.color.set(0x9a9aa0);
    const low = new THREE.TubeGeometry(curve, Math.round(pts.length / 7), 1, 6, false), lp = low.attributes.position, ls = Math.round(pts.length / 7);
    for (let i = 0; i <= ls; i++) { const c = curve.getPointAt(i / ls), r = Math.max(0.0005, (w(i / ls) / 2) * S); for (let j = 0; j <= 6; j++) { const k = i * 7 + j; lp.setXYZ(k, c.x + (lp.getX(k) - c.x) * r, c.y + (lp.getY(k) - c.y) * r, c.z + (lp.getZ(k) - c.z) * r); } }
    const flat = low.toNonIndexed(); flat.computeVertexNormals();
    g.add(new THREE.Mesh(flat, m));
    g.add(new THREE.LineSegments(new THREE.WireframeGeometry(low), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 })));
  } else g.add(new THREE.Mesh(geo, m));
  // uç kapakları: baş tam küre, kuyruk ince
  if (eye) {
    // Göz: gövde yüzeyine gömülü koyu, parlak küçük küre (2B'deki boşluğun karşılığı)
    const [ex, ey, er] = eye; let best = 0, bd = 1e9;
    for (let i = 0; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - ex, pts[i][1] - ey); if (d < bd) { bd = d; best = i; } }
    const tw = w(best / (pts.length - 1)) / 2, dz = Math.sqrt(Math.max(0, tw * tw - bd * bd));
    const em = new THREE.Mesh(new THREE.SphereGeometry(er * 1.15 * S, 24, 16), new THREE.MeshPhysicalMaterial({ color: 0x050505, metalness: 0.2, roughness: 0.05, clearcoat: 1 }));
    em.position.set((ex - 50) * S, (50 - ey) * S, (-(pts[best][2] || 0) + dz * 0.82) * S); g.add(em);
  }
  if (head) {
    // Badem baş: gidiş yönünde uzatılmış elipsoit (2B'deki headRing ile aynı ölçü)
    const [len, wid] = head, e = curve.getPointAt(1), u = curve.getTangentAt(1).normalize();
    const hm = new THREE.Mesh(new THREE.SphereGeometry(1, mesh ? 7 : 48, mesh ? 5 : 32), m);
    hm.scale.set(len * 0.5 * S, (wid / 2) * S, (wid / 2) * 0.78 * S);
    hm.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), u);
    hm.position.copy(e).addScaledVector(u, len * 0.04 * S); g.add(hm);
  }
  for (const t of head ? [0] : [0, 1]) {
    const r = (w(t) / 2) * S; if (r < 0.002) continue;
    const s = new THREE.Mesh(new THREE.SphereGeometry(r, mesh ? 7 : 32, mesh ? 5 : 24), m); s.position.copy(curve.getPointAt(t)); g.add(s);
  }
  if (sphere) { const [x, y, z, r] = sphere; const s = new THREE.Mesh(new THREE.SphereGeometry(r * S, 96, 64), chrome()); s.position.set((x - 50) * S, (50 - y) * S, -z * S); g.add(s); }
  return g;
}

function extrudeMesh(svgInner) {
  const data = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${svgInner.replace(/currentColor/g, "#fff")}</svg>`);
  const g = new THREE.Group(), m = chrome();
  for (const p of data.paths) {
    if ((p.userData?.style?.fill || "") === "none") continue;
    for (const shape of SVGLoader.createShapes(p)) {
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 9, bevelEnabled: true, bevelThickness: 2.2, bevelSize: 1.1, bevelSegments: 8, curveSegments: 48 });
      const mesh = new THREE.Mesh(geo, m); g.add(mesh);
    }
  }
  g.scale.set(S, -S, S); g.position.set(-50 * S, 50 * S, -5 * S);
  const wrap = new THREE.Group(); wrap.add(g); return wrap;
}

export function buildMark(mark) {
  if (mark.tube) return tubeMesh(mark.tube);
  return extrudeMesh(mark.icon ? mark.icon() : mark.svg());
}

let shared;
function setup(canvas, w, h) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio)); renderer.setSize(w, h, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x000000);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  const cam = new THREE.PerspectiveCamera(30, w / h, 0.1, 50); cam.position.set(0.5, 0.35, 4.6); cam.lookAt(0, 0, 0);
  return { renderer, scene, cam };
}

// Tüm işaretlerin 3B küçük resmi, tek WebGL bağlamıyla sırayla
export async function thumbs(marks, size = 360) {
  const canvas = document.createElement("canvas");
  shared = shared || setup(canvas, size, size);
  const out = {};
  for (const mk of marks) {
    const obj = buildMark(mk); obj.rotation.set(-0.12, -0.42, 0); shared.scene.add(obj);
    shared.renderer.render(shared.scene, shared.cam); out[mk.id] = shared.renderer.domElement.toDataURL("image/png");
    shared.scene.remove(obj);
    await new Promise((r) => setTimeout(r, 0));
  }
  return out;
}

// Büyük, döndürülebilir görüntüleyici
export function openViewer(canvas, mark) {
  const { renderer, scene, cam } = setup(canvas, canvas.clientWidth, canvas.clientHeight);
  const obj = buildMark(mark); scene.add(obj);
  const ctl = new OrbitControls(cam, canvas); ctl.enableDamping = true; ctl.autoRotate = true; ctl.autoRotateSpeed = 1.6; ctl.enablePan = false;
  let raf; const loop = () => { ctl.update(); renderer.render(scene, cam); raf = requestAnimationFrame(loop); }; loop();
  return () => { cancelAnimationFrame(raf); ctl.dispose(); renderer.dispose(); };
}
