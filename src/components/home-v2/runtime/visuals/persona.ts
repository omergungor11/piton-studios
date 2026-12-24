/**
 * visuals/persona — "Muhatabınız" sahnesi: şapkalı, gözlüklü adam arkadan ışık alan bir gölge olarak durur. Model bize ait, kodla
 * yontulur (scripts/persona/build.py); gözlük burada kurulur.
 *
 * Ana sahnenin renderer'ına görünüm olarak çizilir (footer amblemi gibi). Baş imleci izler; sahneye girince ve
 * tıklanınca şapkasını kaldırıp selam verir. Gövde herodaki küre gibi üçgenlere dağılır; cephe kaydırmaya bağlıdır:
 * girişte yukarıdan inip figürü toplar, çıkışta yükselip siler.
 */
import {
  ACESFilmicToneMapping,
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  Float32BufferAttribute,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  ShaderMaterial,
  Shape,
  TubeGeometry,
  Vector3,
  Vector4,
  DoubleSide,
  WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { deferUntilRevealed } from "@/components/home-v2/runtime/core/tasks";
import { breathe, quietMoment, viewHeight, viewWidth } from "@/components/home-v2/runtime/gl/frame-size";
import { getRenderer, onFrame, precompile, rectInCanvas } from "@/components/home-v2/runtime/gl/scene";
import { createRevealUniforms } from "@/components/home-v2/runtime/gl/triangle-grid";
import { isReducedMotion } from "@/components/home-v2/runtime/sections/reveal";
import { TRIANGLE_CUT_GLSL } from "@/components/home-v2/runtime/visuals/triangle-cut";

const MODEL = "/v2/models/persona.glb"; // kaynağı: scripts/persona/build.py
/** Başın döndüğü eklem ve şapkanın kalktığı eksen, model koordinatında. */
const NECK = new Vector3(0, -1.15, -0.28);
const HAT_Y = 0.55;
const MODEL_END = -3.3;

/** Bütün parçaların ortak değerleri; her karede yazılır. */
const shared = {
  ...createRevealUniforms(),
  uFront: { value: new Vector3(0, 1, 0) },
  uLean: { value: 0 },
};

const SHADOW_VERT = /* glsl */ `
varying vec3 vN, vV, vP;
void main() {
  vP = position;
  vec4 m = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = -m.xyz;
  gl_Position = projectionMatrix * m;
}`;

/** Yalnız kenarlar ışık alır: sol üstten güçlü, sağdan zayıf. Saçta ışık tel tel kırılır. */
const shadowMaterial = (hair: boolean) =>
  new ShaderMaterial({
    uniforms: shared,
    transparent: true,
    vertexShader: SHADOW_VERT,
    fragmentShader: /* glsl */ `
varying vec3 vN, vV, vP;
uniform float uLean;
${TRIANGLE_CUT_GLSL}
float hash3(vec3 p) { p = fract(p * 0.318 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
void main() {
  vec2 torn = triangleCut();
  if (torn.x < 0.01) discard;
  vec3 n = normalize(vN);
  float f = 1.0 - abs(dot(n, normalize(vV)));
  float left = pow(f, 2.2) * smoothstep(0.1, 0.9, -n.x + n.y * 0.45);
  float right = pow(f, 3.2) * smoothstep(0.2, 1.0, n.x + n.y * 0.3);
  float fibre = 0.75 + 0.5 * hash3(floor(vP * 130.0));
  ${
    hair
      ? `float turn = atan(vP.x, vP.z + 0.12) + 0.16 * sin(vP.y * 4.2);
  fibre = 0.35 + 0.9 * pow(0.5 + 0.5 * sin(turn * 150.0 + 4.0 * sin(vP.y * 7.0)), 1.5);
  left = pow(f, 1.5) * smoothstep(-0.1, 0.8, -n.x + n.y * 0.3) * 0.7;
  right = pow(f, 1.8) * smoothstep(0.0, 0.9, n.x + n.y * 0.2) * 0.8;`
      : ""
  }
  vec3 c = vec3(0.012) + (left * 1.25 * (1.0 - uLean * 0.5) + right * 0.8 * (1.0 + uLean * 0.6)) * fibre;
  gl_FragColor = vec4(c + torn.y * 0.5, torn.x);
}`,
  });

function buildGlasses(frame: ShaderMaterial, glass: MeshPhysicalMaterial) {
  const group = new Group();
  const shape = new Shape();
  shape.moveTo(-0.25, 0.1);
  shape.bezierCurveTo(-0.22, 0.165, -0.1, 0.165, 0.02, 0.165);
  shape.bezierCurveTo(0.2, 0.165, 0.31, 0.16, 0.3, 0.06);
  shape.bezierCurveTo(0.29, -0.11, 0.14, -0.17, 0.01, -0.165);
  shape.bezierCurveTo(-0.16, -0.155, -0.25, -0.08, -0.25, 0.1);
  // Cam yüzün kavisini izler; merkeze halkalar hâlinde örülür ki yansıma kırılmadan aksın.
  const bend = (x: number, y: number) => -0.55 * x * x - 0.35 * y * y;
  const outline = shape.getSpacedPoints(120);
  const rings = 16;
  const points: number[] = [];
  const normals: number[] = [];
  const index: number[] = [];
  for (let ring = 0; ring <= rings; ring++)
    outline.forEach((point, i) => {
      const x = (point.x * ring) / rings;
      const y = (point.y * ring) / rings;
      points.push(x, y, bend(x, y));
      normals.push(...new Vector3(1.1 * x, 0.7 * y, 1).normalize().toArray());
      if (!ring || !i) return;
      const a = ring * outline.length + i;
      const b = a - outline.length;
      index.push(b - 1, a - 1, a, b - 1, a, b);
    });
  const lens = new BufferGeometry();
  lens.setAttribute("position", new Float32BufferAttribute(points, 3));
  lens.setAttribute("normal", new Float32BufferAttribute(normals, 3));
  lens.setIndex(index);
  const loop = new CatmullRomCurve3(outline.slice(0, -1).map((p) => new Vector3(p.x, p.y, bend(p.x, p.y))), true);
  const rim = new TubeGeometry(loop, 160, 0.021, 12, true);
  const path = (list: number[][], side = 1) => new CatmullRomCurve3(list.map(([x, y, z]) => new Vector3(x * side, y, z)));
  for (const side of [-1, 1]) {
    const eye = new Group();
    eye.add(new Mesh(rim, frame), new Mesh(lens, glass));
    eye.position.set(side * 0.335, 0.06, 0.93);
    eye.rotation.y = side * 0.24;
    eye.scale.x = side;
    // Sap saçın içinde kaybolur.
    group.add(eye, new Mesh(new TubeGeometry(path([[0.6, 0.14, 0.82], [0.7, 0.14, 0.6], [0.735, 0.13, 0.1]], side), 40, 0.017, 10), frame));
  }
  group.add(new Mesh(new TubeGeometry(path([[-0.1, 0.1, 0.93], [0, 0.14, 0.965], [0.1, 0.1, 0.93]]), 24, 0.018, 10), frame));
  group.position.copy(NECK).negate();
  return group;
}

async function buildPersona() {
  const { scene: model } = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(MODEL);
  model.updateMatrixWorld(true);
  const shadow = shadowMaterial(false);
  const locks = shadowMaterial(true);
  const glass = new MeshPhysicalMaterial({ color: 0x020203, roughness: 0.04, metalness: 0, clearcoat: 1, envMapIntensity: 1.3, side: DoubleSide, transparent: true });
  glass.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, shared);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\n${TRIANGLE_CUT_GLSL}`)
      .replace("#include <opaque_fragment>", "#include <opaque_fragment>\nvec2 torn = triangleCut(); if (torn.x < 0.01) discard; gl_FragColor.a *= torn.x; gl_FragColor.rgb += torn.y * 0.5;");
  };

  const body = new Group();
  const head = new Group();
  const hat = new Group();
  head.position.copy(NECK);
  head.add(hat);
  const sources: Mesh[] = [];
  model.traverse((node) => {
    if ((node as Mesh).isMesh) sources.push(node as Mesh);
  });
  for (const source of sources) {
    const name = ["skin", "hair", "sweater", "coat", "hat", "ribbon"].find((key) => source.name.startsWith(key) || source.parent?.name.startsWith(key));
    if (!name) continue;
    await breathe(); // her parça ayrı: kaydırırken tek uzun iş olmasın
    // Sıkıştırılmış konumlar 0–1 aralığında; gölgelendirici dokuyu gerçek ölçüde okusun.
    const geometry = source.geometry.clone();
    const at = geometry.getAttribute("position");
    const out = new Float32Array(at.count * 3);
    const point = new Vector3();
    for (let i = 0; i < at.count; i++) point.fromBufferAttribute(at, i).applyMatrix4(source.matrixWorld).toArray(out, i * 3);
    geometry.setAttribute("position", new BufferAttribute(out, 3));
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
    const mesh = new Mesh(geometry, name === "hair" ? locks : shadow);
    if (name === "coat" || name === "sweater") body.add(mesh);
    else if (name === "hat" || name === "ribbon") {
      mesh.position.y = -HAT_Y;
      hat.add(mesh);
    } else {
      mesh.position.copy(NECK).negate();
      head.add(mesh);
    }
  }
  await breathe();
  head.add(buildGlasses(shadow, glass));

  const rig = new Group();
  rig.add(body, head);
  return { rig, head, hat, glass };
}

/** Arkadaki ışıklı duman: figür bunun önünde gölge olarak okunur. */
const buildSmoke = () =>
  new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uTime: { value: 0 }, uLean: shared.uLean, uShow: { value: 0 } },
    vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: /* glsl */ `
varying vec2 vUv;
uniform float uTime, uLean, uShow;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y);
}
float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.03 + 7.0; a *= 0.5; } return s; }
void main() {
  vec2 p = (vUv - vec2(0.5 - uLean * 0.04, 0.56)) * vec2(1.22, 1.0);
  float s = fbm(p * 4.0 + vec2(uTime * 0.05, -uTime * 0.07) + fbm(p * 3.0 - uTime * 0.04));
  float glow = exp(-dot(p, p) * 13.0) * (0.16 + s * 0.75);
  float fade = smoothstep(0.48, 0.2, length((vUv - 0.5) * vec2(1.25, 1.0)));
  gl_FragColor = vec4(vec3(0.86, 0.89, 0.95), glow * 0.62 * fade * uShow);
}`,
  });

/** Camda yansıyan karanlık stüdyo: birkaç ince ışık paneli. */
function buildStudio(renderer: WebGLRenderer) {
  const room = new Scene();
  const panels = [[1.4, 9, -7, 1, -2, 9], [0.8, 9, 7, 1, -3, 7], [7, 1.2, 0, 8, 1, 5], [0.5, 6, 3.4, 1, 7, 3.2], [3, 0.5, -4, -5, 5, 1.2]];
  for (const [w, h, x, y, z, power] of panels) {
    const panel = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(power, power, power), side: DoubleSide }));
    panel.position.set(x, y, z);
    panel.lookAt(0, 0, 0);
    room.add(panel);
  }
  const pmrem = new PMREMGenerator(renderer);
  const { texture } = pmrem.fromScene(room, 0.015);
  pmrem.dispose();
  return texture;
}

export function initPersona() {
  const slot = document.querySelector<HTMLElement>(".persona__figure");
  if (!slot || slot.dataset.gl) return;
  slot.dataset.gl = "pending";
  deferUntilRevealed(
    () => {
      // Model yalnız bölüme yaklaşınca iner.
      const near = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          near.disconnect();
          mount(slot).catch((error) => console.error("Muhatap modeli yüklenemedi:", error));
        },
        { rootMargin: "250% 0px" },
      );
      near.observe(slot);
    },
    { idleWait: 2000 },
  );
}

async function mount(slot: HTMLElement) {
  const renderer = getRenderer() as WebGLRenderer | null;
  if (!renderer) return; // WebGL yok: bölüm yalnız metinle kalır
  const { rig, head, hat, glass } = await buildPersona();
  // Stüdyo yansıması bölünemeyen senkron derleme ve çizimdir; kaydırma durunca yapılır.
  await quietMoment();
  if (!slot.isConnected) return;
  glass.envMap = buildStudio(renderer);
  const scene = new Scene();
  const camera = new PerspectiveCamera(26, 1, 0.1, 50);
  const smoke = buildSmoke();
  const haze = new Mesh(new PlaneGeometry(1, 1), smoke);
  haze.position.z = -2.4;
  scene.add(haze, rig);

  /** Çerçevenin bu karedeki yeri; `area` okur, `step` ve imleç kullanır. */
  let box = slot.getBoundingClientRect();
  let width = slot.clientWidth;
  let height = slot.clientHeight;
  const view = new Vector4();
  const look = { x: 0, y: 0, tx: 0, ty: 0 };
  const tip = { x: 0, v: 0, hold: 0 };
  const mouse = { x: 0, y: 0, on: 0 };
  let enter = 0;
  let leave = 0;
  let greeted = false;
  let last = performance.now();
  const greet = () => (tip.hold = 0.75);

  window.addEventListener(
    "pointermove",
    (event) => {
      const rect = box;
      mouse.x = event.clientX - rect.left;
      mouse.y = rect.bottom - event.clientY;
      mouse.on = event.pointerType === "touch" || isReducedMotion() ? 0 : 1;
      if (rect.bottom < 0 || rect.top > viewHeight()) return;
      look.tx = MathUtils.clamp((event.clientX - (rect.left + rect.width / 2)) / (viewWidth() * 0.5), -1, 1);
      look.ty = MathUtils.clamp((event.clientY - (rect.top + rect.height * 0.4)) / (viewHeight() * 0.5), -1, 1);
    },
    { passive: true },
  );
  slot.addEventListener("click", greet);

  const step = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const still = isReducedMotion();
    const rect = box;
    const vh = viewHeight();
    const goal = still ? 1 : MathUtils.clamp((vh * 0.95 - rect.top) / (vh * 0.6), 0, 1);
    enter += (goal - enter) * (still ? 1 : 1 - Math.exp(-dt * 5));
    leave = still ? 0 : MathUtils.clamp((vh * 0.92 - rect.bottom) / (vh * 0.7), 0, 1);
    if (enter > 0.96 && !greeted) {
      greeted = true;
      if (!still) greet();
    }
    if (enter < 0.2) greeted = false;

    const follow = 1 - Math.exp(-dt * 4);
    look.x += ((still ? 0 : look.tx) - look.x) * follow;
    look.y += ((still ? 0 : look.ty) - look.y) * follow;
    tip.hold = Math.max(0, tip.hold - dt);
    const pull = 90 * ((tip.hold > 0 ? 1 : 0) - tip.x) - 15 * tip.v;
    tip.v += pull * dt;
    tip.x += tip.v * dt;

    const t = still ? 0 : now / 1000;
    const rise = 1 - Math.pow(1 - enter, 3);
    rig.position.y = 0.62 - (1 - rise) * 1.4 + Math.sin(t * 1.1) * 0.015;
    rig.rotation.y = -0.22 + (1 - rise) * 0.6 + look.x * 0.12;
    head.rotation.set(look.y * 0.26 + Math.sin(t * 0.7) * 0.015 + tip.x * 0.1, look.x * 0.62 + Math.sin(t * 0.43) * 0.03, -look.x * 0.06);
    hat.position.set(tip.x * 0.1, HAT_Y - NECK.y + tip.x * 0.3, -NECK.z - tip.x * 0.04);
    hat.rotation.set(0.05 - tip.x * 0.2, 0, -0.045 - tip.x * 0.24);
    shared.uLean.value = look.x;
    smoke.uniforms.uTime.value = t;
    smoke.uniforms.uShow.value = rise * (1 - leave);
  };

  // Program hazır olmadan çizilirse ilk kare derlemeyi bekler.
  await precompile(scene, camera, { toneMapping: ACESFilmicToneMapping as never });
  onFrame({
    area: () => {
      if (!slot.isConnected) return null;
      box = slot.getBoundingClientRect();
      const rect = rectInCanvas(slot, box);
      if (rect.w <= 0 || rect.y + rect.h <= 0 || rect.y >= viewHeight()) return null;
      width = slot.clientWidth;
      height = slot.clientHeight;
      return rect;
    },
    draw: (gl: WebGLRenderer) => {
      step(performance.now());
      camera.aspect = width / Math.max(1, height);
      // Dar ve uzun çerçevede omuzlar sığsın diye kamera geri çekilir.
      camera.position.set(0, 0, 9.4 * Math.max(1, 0.86 / camera.aspect));
      camera.updateProjectionMatrix();
      gl.getCurrentViewport(view);
      const tan = Math.tan(MathUtils.degToRad(camera.fov / 2));
      // Duman çerçevenin içinde söner, kenarı görünmez.
      const back = 2 * tan * (camera.position.z - haze.position.z);
      haze.scale.set(Math.min(13, back * camera.aspect * 1.16), Math.min(10, back), 1);
      // Taban: çerçevenin altı ya da (telefonda) modelin kendi bitişi, hangisi yukarıdaysa. Çıkarken yükselip figürü siler.
      const reach = tan * camera.position.z;
      const floor = Math.max(0, ((MODEL_END + rig.position.y) / reach + 1) / 2);
      shared.uDpr.value = view.w / Math.max(1, height);
      shared.uOrigin.value.set(view.x, view.y);
      shared.uCursor.value.set(mouse.x, mouse.y, mouse.on);
      shared.uFront.value.set((floor - 0.02 + (1 - enter) * 0.7 + leave * 0.95) * height, height * 0.34, isReducedMotion() ? 0 : performance.now() / 1000);
      const { toneMapping, toneMappingExposure } = gl;
      gl.toneMapping = ACESFilmicToneMapping;
      gl.toneMappingExposure = 1;
      gl.render(scene, camera);
      gl.toneMapping = toneMapping;
      gl.toneMappingExposure = toneMappingExposure;
    },
  });
  slot.dataset.gl = "on";
}
