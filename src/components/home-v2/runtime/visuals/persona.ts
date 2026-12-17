/**
 * visuals/persona — "Muhatabınız" sahnesi: fötr şapkalı, güneş gözlüklü büst. Model bize ait, kodla yontulur (scripts/persona/build.py);
 * gözlük burada kurulur.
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
  DirectionalLight,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  Shape,
  TorusGeometry,
  Vector3,
  Vector4,
  WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { deferUntilRevealed } from "@/components/home-v2/runtime/core/tasks";
import { getRenderer, onFrame, precompile, rectInCanvas } from "@/components/home-v2/runtime/gl/scene";
import { isReducedMotion } from "@/components/home-v2/runtime/sections/reveal";
import { TRIANGLE_CUT_GLSL } from "@/components/home-v2/runtime/visuals/triangle-cut";
import { ChromeScene } from "@/components/home-v2/runtime/visuals/chrome-text";

const MODEL = "/v2/models/persona.glb"; // kaynağı: scripts/persona/build.py
/** Başın döndüğü eklem ve şapkanın kalktığı eksen, model koordinatında. */
const NECK_Y = -1.15;
const NECK_Z = -0.28;
const HAT_Y = 0.55;
const MODEL_END = -3.3;

/** Üçgenlerin tabanı ve ölçüsü; her karede çerçeveye göre yazılır (mount → draw). */
const cut = { value: new Vector4(0, 0, 30, 1) };

/** Kumaş ve keçe dokusu: modelin üstüne serilen ince gürültü, yüzeyi fotoğrafa yaklaştırır. */
function grain(material: MeshPhysicalMaterial, scale: number, strength: number, fade = false, ribbed = false) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uCut = cut;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vModel;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvModel = position;");
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vModel;
        ${fade ? TRIANGLE_CUT_GLSL : ""}
        float hash3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float noise3(vec3 x) {
          vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
        }`,
      )
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
        float fibre = noise3(vModel * ${scale.toFixed(1)}) * 0.6 + noise3(vModel * ${(scale * 2.7).toFixed(1)}) * 0.4;
        diffuseColor.rgb *= 1.0 + (fibre - 0.5) * ${(strength * 2).toFixed(2)};
        roughnessFactor = clamp(roughnessFactor + (fibre - 0.5) * ${strength.toFixed(2)}, 0.05, 1.0);
        ${ribbed ? "diffuseColor.rgb *= mix(1.0, 0.55 + 0.45 * cos(atan(vModel.x, vModel.z + 0.27) * 60.0), smoothstep(-1.75, -1.6, vModel.y));" : ""}
        ${fade ? "vec2 torn = triangleCut(); if (torn.x < 0.01) discard; diffuseColor.a *= torn.x;" : ""}`,
      )
      .replace("#include <opaque_fragment>", `${fade ? "outgoingLight += torn.y * 0.5;" : ""}\n#include <opaque_fragment>`);
  };
  material.customProgramCacheKey = () => `persona-${scale}-${strength}-${fade}-${ribbed}`;
  return material;
}

async function buildPersona() {
  const { scene: model } = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(MODEL);
  model.updateMatrixWorld(true);

  const skin = grain(new MeshPhysicalMaterial({ color: 0x6b625d, roughness: 0.58, metalness: 0, specularIntensity: 0.6, envMapIntensity: 0.1 }), 70, 0.12);
  const locks = grain(new MeshPhysicalMaterial({ color: 0x0a0909, roughness: 0.6, metalness: 0, envMapIntensity: 0.15 }), 60, 0.4);
  const felt = grain(new MeshPhysicalMaterial({ color: 0x17171a, roughness: 0.88, metalness: 0, sheen: 1, sheenRoughness: 0.55, sheenColor: new Color(0x55565c), envMapIntensity: 0.12 }), 90, 0.3);
  const satin = new MeshPhysicalMaterial({ color: 0x08080a, roughness: 0.42, metalness: 0.1, envMapIntensity: 0.35 });
  const wool = grain(new MeshPhysicalMaterial({ color: 0x101013, roughness: 0.85, metalness: 0, sheen: 0.8, sheenRoughness: 0.6, sheenColor: new Color(0x3c3d42), envMapIntensity: 0.12, transparent: true }), 80, 0.3, true);
  const knit = grain(new MeshPhysicalMaterial({ color: 0x2a2a2e, roughness: 0.9, metalness: 0, sheen: 0.6, sheenRoughness: 0.6, sheenColor: new Color(0x606168), envMapIntensity: 0.12, transparent: true }), 70, 0.3, true, true);
  const chrome = new MeshPhysicalMaterial({ color: 0xd2d2d6, roughness: 0.08, metalness: 1, envMapIntensity: 0.55 });
  const glass = new MeshPhysicalMaterial({ color: 0x020203, roughness: 0.05, metalness: 0, clearcoat: 1, clearcoatRoughness: 0, envMapIntensity: 0.28 });
  const look: Record<string, MeshPhysicalMaterial> = { skin, hair: locks, hat: felt, ribbon: satin, coat: wool, sweater: knit };

  const body = new Group();
  const head = new Group();
  const hat = new Group();
  head.position.set(0, NECK_Y, NECK_Z);
  hat.position.set(0, HAT_Y - NECK_Y, -NECK_Z);
  head.add(hat);
  model.traverse((node) => {
    const source = node as Mesh;
    if (!source.isMesh) return;
    const name = Object.keys(look).find((key) => source.name.startsWith(key) || source.parent?.name.startsWith(key));
    if (!name) return;
    const mesh = new Mesh(source.geometry, look[name]);
    source.matrixWorld.decompose(mesh.position, mesh.quaternion, mesh.scale);
    // Sıkıştırılmış konumlar 0–1 aralığında; gölgelendirici dokuyu ve solmayı gerçek ölçüde okusun.
    mesh.updateMatrix();
    const real = mesh.geometry.clone();
    const at = real.getAttribute("position");
    const out = new Float32Array(at.count * 3);
    const point = new Vector3();
    for (let i = 0; i < at.count; i++) point.fromBufferAttribute(at, i).applyMatrix4(mesh.matrix).toArray(out, i * 3);
    real.setAttribute("position", new BufferAttribute(out, 3));
    real.computeBoundingBox();
    real.computeBoundingSphere();
    mesh.geometry = real;
    mesh.position.set(0, 0, 0);
    mesh.quaternion.identity();
    mesh.scale.setScalar(1);
    if (name === "coat" || name === "sweater") body.add(mesh);
    else if (name === "hat" || name === "ribbon") {
      mesh.position.y = -HAT_Y;
      hat.add(mesh);
    } else {
      mesh.position.set(0, -NECK_Y, -NECK_Z);
      head.add(mesh);
    }
  });

  // Gözlük: kalın çerçeve, yüzün kavisini izleyen camlar
  const glasses = new Group();
  glasses.position.set(0, -NECK_Y, -NECK_Z);
  const lens = new Shape();
  lens.moveTo(-0.25, 0.13);
  lens.bezierCurveTo(-0.1, 0.155, 0.12, 0.16, 0.25, 0.15);
  lens.bezierCurveTo(0.31, 0.145, 0.3, 0.08, 0.285, 0.02);
  lens.bezierCurveTo(0.25, -0.13, 0.12, -0.165, 0, -0.16);
  lens.bezierCurveTo(-0.16, -0.155, -0.235, -0.08, -0.25, 0.02);
  lens.closePath();
  const options = { bevelEnabled: true, bevelSegments: 8, curveSegments: 40 };
  const wrap = (geometry: BufferGeometry) => {
    const at = geometry.getAttribute("position");
    for (let i = 0; i < at.count; i++) at.setZ(i, at.getZ(i) - 0.55 * at.getX(i) * at.getX(i) - 0.35 * at.getY(i) * at.getY(i));
    geometry.computeVertexNormals();
    return geometry;
  };
  // Cam: dış çizgiden merkeze halkalar hâlinde örülür, yansıma kırılmadan aksın.
  const outline = lens.getSpacedPoints(96);
  const rings = 14;
  const panePoints: number[] = [];
  const paneNormals: number[] = [];
  const paneIndex: number[] = [];
  for (let ring = 0; ring <= rings; ring++)
    outline.forEach((point, i) => {
      const x = (point.x * ring) / rings;
      const y = (point.y * ring) / rings;
      panePoints.push(x, y, -0.55 * x * x - 0.35 * y * y);
      paneNormals.push(...new Vector3(1.1 * x, 0.7 * y, 1).normalize().toArray());
      if (!ring || !i) return;
      const a = ring * outline.length + i;
      const b = a - outline.length;
      paneIndex.push(b - 1, a - 1, a, b - 1, a, b);
    });
  const paneGeometry = new BufferGeometry();
  paneGeometry.setAttribute("position", new BufferAttribute(new Float32Array(panePoints), 3));
  paneGeometry.setAttribute("normal", new BufferAttribute(new Float32Array(paneNormals), 3));
  paneGeometry.setIndex(paneIndex);
  glass.side = DoubleSide;
  const frameGeometry = wrap(new ExtrudeGeometry(lens, { ...options, depth: 0.022, bevelThickness: 0.018, bevelSize: 0.034 }));
  for (const side of [-1, 1]) {
    const eye = new Group();
    const pane = new Mesh(paneGeometry, glass);
    pane.position.z = 0.046;
    eye.add(new Mesh(frameGeometry, chrome), pane);
    eye.position.set(side * 0.335, 0.06, 0.865);
    eye.rotation.y = side * 0.24;
    eye.scale.x = side;
    const temple = new Mesh(new BoxGeometry(0.026, 0.055, 0.9), chrome);
    temple.position.set(side * 0.7, 0.13, 0.33);
    temple.rotation.y = side * -0.12;
    glasses.add(eye, temple);
  }
  const bridge = new Mesh(new TorusGeometry(0.085, 0.02, 12, 32, Math.PI), chrome);
  bridge.scale.y = 0.55;
  bridge.position.set(0, 0.085, 0.925);
  glasses.add(bridge);
  head.add(glasses);

  const rig = new Group();
  rig.add(body, head);
  return { rig, head, hat, materials: [...Object.values(look), chrome, glass] };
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
  const { rig, head, hat, materials } = await buildPersona();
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

  // Film ışığı: iki arka ışık kenarları çizer, sol üstten gelen ana ışık yüzü yontar, şapkanın gölgesi alna düşer.
  const lights: ReadonlyArray<readonly [number, number, number, number]> = [[-4, 2.6, -2.8, 6.5], [4.4, 1.8, -2.4, 5], [-3.4, 3.4, 3.6, 3.1], [3, -0.5, 4, 0.22]];
  lights.forEach(([x, y, z, power], i) => {
    const light = new DirectionalLight(0xffffff, power);
    light.position.set(x, y, z);
    if (i === 2) {
      light.castShadow = true;
      light.shadow.mapSize.set(1024, 1024);
      light.shadow.radius = 5;
      light.shadow.normalBias = 0.025;
      Object.assign(light.shadow.camera, { left: -2.4, right: 2.4, top: 2.6, bottom: -2.8, near: 0.5, far: 11 });
    }
    scene.add(light);
  });
  renderer.shadowMap.enabled = true; // sitedeki diğer sahnelerde gölge veren ışık yok, onları etkilemez
  rig.traverse((node) => {
    if (node instanceof Mesh) node.castShadow = node.receiveShadow = true;
  });

  const view = new Vector4();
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
    hat.position.set(tip.x * 0.1, HAT_Y - NECK_Y + tip.x * 0.3, -NECK_Z - tip.x * 0.04);
    hat.rotation.set(0.05 - tip.x * 0.2, 0, -0.045 - tip.x * 0.24);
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
      gl.getCurrentViewport(view);
      // Taban: çerçevenin altı ya da (telefonda) modelin kendi bitişi, hangisi yukarıdaysa.
      const reach = Math.tan(MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      const floor = Math.max(0, ((MODEL_END + rig.position.y) / reach + 1) / 2);
      cut.value.set(view.x, view.y + floor * view.w, view.w / 24, view.w * 0.3);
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
