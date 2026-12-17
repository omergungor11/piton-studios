/**
 * visuals/persona — "Muhatabınız" sahnesi: şapkalı, güneş gözlüklü büst. Modelin tamamı kodla üretilir (indirilen dosya yok).
 *
 * Ana sahnenin renderer'ına görünüm olarak çizilir (footer amblemi gibi). Baş imleci izler; sahneye girince ve
 * tıklanınca şapkasını kaldırıp selam verir.
 */
import {
  ACESFilmicToneMapping,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  IcosahedronGeometry,
  LatheGeometry,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  Shape,
  Vector2,
  WebGLRenderer,
} from "three";
import { deferUntilRevealed } from "@/components/home-v2/runtime/core/tasks";
import { getRenderer, onFrame, precompile, rectInCanvas } from "@/components/home-v2/runtime/gl/scene";
import { isReducedMotion } from "@/components/home-v2/runtime/sections/reveal";
import { ChromeScene } from "@/components/home-v2/runtime/visuals/chrome-text";

type Point = [number, number];

/** Her yüzey kendi normalini alır: sitenin üçgen diliyle aynı, yontulmuş görünüm. */
function facet(geometry: BufferGeometry, bend?: (x: number, y: number, z: number) => [number, number, number]) {
  const flat = geometry.index ? geometry.toNonIndexed() : geometry;
  const at = flat.getAttribute("position");
  if (bend) for (let i = 0; i < at.count; i++) at.setXYZ(i, ...bend(at.getX(i), at.getY(i), at.getZ(i)));
  flat.computeVertexNormals();
  return flat;
}
const lathe = (points: Point[], segments: number) => new LatheGeometry(points.map(([r, y]) => new Vector2(r, y)), segments);
const bump = (d: number, width: number) => Math.exp(-(d * d) / (width * width));

function buildPersona() {
  const skin = new MeshPhysicalMaterial({ color: 0x2a2a2e, roughness: 0.5, metalness: 0.35, envMapIntensity: 0.55 });
  const felt = new MeshPhysicalMaterial({ color: 0x0c0c0e, roughness: 0.7, metalness: 0.15, envMapIntensity: 0.5 });
  const chrome = new MeshPhysicalMaterial({ color: 0xd2d2d6, roughness: 0.06, metalness: 1, envMapIntensity: 0.95 });
  const glass = new MeshPhysicalMaterial({ color: 0x050506, roughness: 0.02, metalness: 0.9, clearcoat: 1, clearcoatRoughness: 0, envMapIntensity: 1.5 });

  const body = new Group();
  // Omuzlar aşağıda karanlığa karışır: köşe renginin alfası yükseklikle azalır.
  const torso = facet(lathe([[0.4, -0.95], [0.46, -1.22], [0.72, -1.4], [1.22, -1.6], [1.56, -1.86], [1.7, -2.2], [1.74, -2.5], [1.76, -2.75], [1.78, -3]], 22), (x, y, z) => [x, y, z * 0.56]);
  const height = torso.getAttribute("position");
  const fade = new Float32Array(height.count * 4);
  for (let i = 0; i < height.count; i++) fade.set([1, 1, 1, MathUtils.smoothstep(height.getY(i), -2.75, -1.7)], i * 4);
  torso.setAttribute("color", new BufferAttribute(fade, 4));
  const cloth = felt.clone();
  cloth.vertexColors = true;
  cloth.transparent = true;
  body.add(
    new Mesh(torso, cloth),
    // Boğazlı kazak
    new Mesh(facet(lathe([[0.42, -0.72], [0.5, -0.78], [0.5, -1.12], [0.56, -1.3]], 18), (x, y, z) => [x, y, z * 0.94]), felt),
  );

  const head = new Group();
  const skull = facet(new IcosahedronGeometry(1, 7), (x, y, z) => {
    const low = Math.max(0, -y);
    const front = Math.max(0, z);
    const jaw = 1 - 0.24 * Math.pow(low, 2.2);
    let nz = z * 0.9 * (1 - 0.1 * low);
    nz += front * bump(x, 0.16) * (0.3 * bump(y + 0.12, 0.17) + 0.14 * bump(y - 0.1, 0.16)); // burun
    nz += front * bump(x, 0.3) * 0.13 * bump(y + 0.82, 0.2); // çene
    nz += front * bump(x, 0.26) * 0.05 * bump(y + 0.47, 0.1); // dudak
    nz -= front * bump(Math.abs(x) - 0.34, 0.16) * 0.08 * bump(y - 0.12, 0.14); // göz çukuru
    return [x * 0.76 * jaw, y * 1.04, nz];
  });
  head.add(new Mesh(skull, skin));
  for (const side of [-1, 1]) {
    const ear = new Mesh(facet(new IcosahedronGeometry(0.2, 1), (x, y, z) => [x * 0.4, y * 1.15, z * 0.75]), skin);
    ear.position.set(side * 0.77, -0.02, -0.04);
    ear.rotation.y = side * 0.35;
    head.add(ear);
  }

  const glasses = new Group();
  const lens = new Shape();
  lens.moveTo(-0.27, 0.15);
  lens.lineTo(0.25, 0.17);
  lens.quadraticCurveTo(0.31, 0.17, 0.3, 0.09);
  lens.quadraticCurveTo(0.27, -0.17, 0.03, -0.18);
  lens.quadraticCurveTo(-0.22, -0.18, -0.27, 0.02);
  lens.closePath();
  const lensGeometry = new ExtrudeGeometry(lens, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 4, curveSegments: 14 });
  const rimGeometry = new ExtrudeGeometry(lens, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.05, bevelSegments: 4, curveSegments: 14 });
  for (const side of [-1, 1]) {
    const eye = new Group();
    const rim = new Mesh(rimGeometry, chrome);
    const pane = new Mesh(lensGeometry, glass);
    pane.position.z = 0.035;
    eye.add(rim, pane);
    eye.position.set(side * 0.36, 0.1, 0.83);
    eye.rotation.y = side * 0.26;
    eye.scale.x = side; // sağ ve sol cam ayna simetrik
    const temple = new Mesh(new BoxGeometry(0.035, 0.07, 0.86), chrome);
    temple.position.set(side * 0.72, 0.17, 0.36);
    temple.rotation.y = side * -0.1;
    glasses.add(eye, temple);
  }
  const bridge = new Mesh(new CylinderGeometry(0.028, 0.028, 0.22, 10), chrome);
  bridge.rotation.z = Math.PI / 2;
  bridge.position.set(0, 0.16, 0.95);
  glasses.add(bridge);
  head.add(glasses);

  const hat = new Group();
  const oval = (x: number, z: number): [number, number] => [x * 0.98, z * 1.12];
  hat.add(
    new Mesh(
      facet(lathe([[0.86, 0], [0.84, 0.3], [0.76, 0.66], [0.66, 0.8], [0.46, 0.8], [0.22, 0.7], [0, 0.66]], 26), (x, y, z) => {
        const pinch = y > 0.4 ? 1 - 0.3 * Math.max(0, z) * ((y - 0.4) / 0.4) : 1;
        const [ox, oz] = oval(x * pinch, z);
        return [ox, y, oz];
      }),
      felt,
    ),
    new Mesh(
      facet(lathe([[0.8, 0.02], [1.08, -0.02], [1.4, 0], [1.46, 0.035], [1.4, 0.06], [1.08, 0.04], [0.8, 0.06]], 34), (x, y, z) => {
        const [ox, oz] = oval(x, z);
        return [ox, y + 0.13 * x * x - 0.09 * Math.max(0, z) * Math.max(0, z), oz];
      }),
      felt,
    ),
    new Mesh(facet(lathe([[0.872, 0.07], [0.866, 0.22]], 26), (x, y, z) => [x * 0.98, y, z * 1.12]), chrome),
  );
  hat.position.set(0, 0.44, -0.03);
  hat.rotation.set(0.02, 0, -0.05);
  head.add(hat);

  const rig = new Group();
  rig.add(body, head);
  return { rig, head, hat, materials: [skin, felt, cloth, chrome, glass] };
}

export function initPersona() {
  const slot = document.querySelector<HTMLElement>(".persona__figure");
  if (!slot || slot.dataset.gl) return;
  slot.dataset.gl = "pending";
  deferUntilRevealed(() => mount(slot), { idleWait: 2000 });
}

function mount(slot: HTMLElement) {
  const renderer = getRenderer() as WebGLRenderer | null;
  if (!renderer) return; // WebGL yok: bölüm yalnız metinle kalır
  const { rig, head, hat, materials } = buildPersona();
  const scene = new Scene();
  const camera = new PerspectiveCamera(26, 1, 0.1, 50);
  scene.add(rig);

  const pmrem = new PMREMGenerator(renderer);
  const studio = new ChromeScene();
  const softbox = new Mesh(new BoxGeometry(7, 0.08, 5), new MeshBasicMaterial({ color: new Color(2, 2, 2), toneMapped: false }));
  softbox.position.set(0, 7, 1);
  studio.add(softbox);
  const env = pmrem.fromScene(studio, 0.009, 0.1, 100);
  studio.dispose();
  pmrem.dispose();
  materials.forEach((material) => (material.envMap = env.texture));

  // Karanlıkta siluet: iki güçlü arka ışık kenarları çizer, önden yalnız hafif bir dolgu.
  const lights: ReadonlyArray<readonly [number, number, number, number]> = [[-4, 2.6, -2.6, 7], [4.4, 1.8, -2.2, 5], [-2.4, 0.6, 5, 1.5]];
  for (const [x, y, z, power] of lights) {
    const light = new DirectionalLight(0xffffff, power);
    light.position.set(x, y, z);
    scene.add(light);
  }

  const look = { x: 0, y: 0, tx: 0, ty: 0 };
  const tip = { x: 0, v: 0, hold: 0 };
  let enter = 0;
  let greeted = false;
  let last = performance.now();
  const greet = () => (tip.hold = 0.75);

  window.addEventListener(
    "pointermove",
    (event) => {
      const rect = slot.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      look.tx = MathUtils.clamp((event.clientX - (rect.left + rect.width / 2)) / (window.innerWidth * 0.5), -1, 1);
      look.ty = MathUtils.clamp((event.clientY - (rect.top + rect.height * 0.4)) / (window.innerHeight * 0.5), -1, 1);
    },
    { passive: true },
  );
  slot.addEventListener("click", greet);

  const step = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const still = isReducedMotion();
    const rect = slot.getBoundingClientRect();
    const goal = still ? 1 : MathUtils.clamp((window.innerHeight * 0.95 - rect.top) / (window.innerHeight * 0.6), 0, 1);
    enter += (goal - enter) * (still ? 1 : 1 - Math.exp(-dt * 5));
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
    rig.position.y = 0.62 - (1 - rise) * 2.4 + Math.sin(t * 1.1) * 0.015;
    rig.rotation.y = -0.22 + (1 - rise) * 0.7 + look.x * 0.12;
    head.rotation.set(look.y * 0.26 + Math.sin(t * 0.7) * 0.015 + tip.x * 0.1, look.x * 0.62 + Math.sin(t * 0.43) * 0.03, -look.x * 0.06);
    hat.position.set(tip.x * 0.12, 0.44 + tip.x * 0.34, -0.03 - tip.x * 0.04);
    hat.rotation.set(0.02 - tip.x * 0.22, 0, -0.05 - tip.x * 0.26);
  };

  onFrame({
    area: () => {
      if (!slot.isConnected) return null;
      const rect = rectInCanvas(slot);
      return rect.w > 0 && rect.y + rect.h > 0 && rect.y < window.innerHeight ? rect : null;
    },
    draw: (gl: WebGLRenderer) => {
      step(performance.now());
      camera.aspect = slot.clientWidth / Math.max(1, slot.clientHeight);
      // Dar ve uzun çerçevede omuzlar sığsın diye kamera geri çekilir.
      camera.position.set(0, 0, 9.4 * Math.max(1, 0.86 / camera.aspect));
      camera.updateProjectionMatrix();
      const { toneMapping, toneMappingExposure } = gl;
      gl.toneMapping = ACESFilmicToneMapping;
      gl.toneMappingExposure = 1;
      gl.render(scene, camera);
      gl.toneMapping = toneMapping;
      gl.toneMappingExposure = toneMappingExposure;
    },
  });
  precompile(scene, camera, { toneMapping: ACESFilmicToneMapping as never });
  slot.dataset.gl = "on";
}
