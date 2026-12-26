// @ts-nocheck
/**
 * gl/scene — core/awkThreeScene.js: renderer, orb, environment, particles, lens, orb reveal, bend, page objects,
 * scroll handler (Ac).
 * Unit: gl-scene · Port of reference/assets/script.pretty.js L51590–53583.
 *
 * Ported verbatim from the bundle (control flow, constants, easings and GLSL unchanged); the minified local names are
 * kept so every line can be diffed against the bundle (bundle name = local name, so each top-level symbol carries its
 * own `bundle` note). Library/other-unit names are bound to their bundle aliases by the imports below
 * (docs/SPEC.md §5, docs/SYMBOLS.md). Exported names are the cross-module contract (docs/SYMBOLS.md), see the end of
 * the file. Client-only module (loaded through src/runtime/boot.ts).
 */
/* eslint-disable */
import { LinearFilter as OrbLinear, MirroredRepeatWrapping as OrbMirror, RepeatWrapping as OrbRepeat, Texture as OrbTexture } from "three";
import { hv2Root } from "@/components/home-v2/runtime/core/root";
import {
  Vector3 as B,
  Vector2 as be,
  Matrix4 as Mt,
  Quaternion as $n,
  Euler as Ks,
  Color as We,
  MathUtils as Tt,
  Scene as ss,
  Fog as $f,
  Mesh as Ct,
  Points as dv,
  PerspectiveCamera as qn,
  OrthographicCamera as ua,
  WebGLRenderer as rp,
  WebGLRenderTarget as zn,
  BufferGeometry as Pt,
  BufferAttribute as sn,
  PlaneGeometry as Mi,
  IcosahedronGeometry as np,
  ShaderMaterial as un,
  LoadingManager as Tv,
  setConsoleFunction as e2,
  SRGBColorSpace as Fn,
  LinearSRGBColorSpace as On,
  ACESFilmicToneMapping as Dr,
  NoToneMapping as hr,
  EquirectangularReflectionMapping as vc,
  HalfFloatType as An,
  DoubleSide as Us,
  NoBlending as ur,
  AdditiveBlending as Rg,
  CustomBlending as pl,
  OneFactor as Es,
  OneMinusSrcAlphaFactor as rs,
} from "three";
import { EffectComposer as w4 } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass as eE } from "three/examples/jsm/postprocessing/RenderPass.js";
import { ShaderPass as dP } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { EXRLoader as m4 } from "three/examples/jsm/loaders/EXRLoader.js";
import { gsap as je, ScrollTrigger as wt } from "@/components/home-v2/runtime/core/lib";
import { qsaCached as Si } from "@/components/home-v2/runtime/core/dom";
import { EASE_OUT as kn } from "@/components/home-v2/runtime/core/ease";
import { updateFrame as Zw } from "@/components/home-v2/runtime/core/page";
import { lenis as Mn } from "@/components/home-v2/runtime/core/scroll";
import { AwkCursor as rn } from "@/components/home-v2/runtime/chrome/cursor";
import { AwkAudioPlayer as Yn } from "@/components/home-v2/runtime/chrome/player";
import { LENS_BEND_GLSL as kv, LENS_EDGE_BLUR_GLSL as Bw, sceneSeconds as fP } from "./lens";
import { DeviceOrientationControls as Q8 } from "./device-orientation-controls";
import {
  WAVE_SPEED as bc,
  BACKGROUND_SHADER_PATCHES as eg,
  POST_FRAGMENT as EH,
  FULLSCREEN_VERTEX as tl,
  POST_DEBUG as TH,
  createShaderBackground as DH,
} from "./background-waves";
import { TRIANGLE_REVEAL_GLSL as g0, createRevealUniforms as yP, fitRevealToModel as xP } from "./triangle-grid";
import { HOVER_TRAIL_GLSL as Ny, PointerTrail as wP, easeInOutQuad as SP } from "./view-helpers";
import { setAutoscrollStopAtRaw as FP, EDGE_ARC_SPAN as UP, getScrollFlow as vG } from "@/components/home-v2/runtime/scroll/autoscroll";
import { loopBottomProgress as AW, loopTopProgress as RW } from "@/components/home-v2/runtime/scroll/loop";
import { STATEMENT_BLUR_PX as CL, getStatementProgress as LW } from "@/components/home-v2/runtime/sections/statement";
import { isTouchLayout } from "@/components/home-v2/runtime/core/config";
import { isLowPower } from "@/components/home-v2/runtime/core/frame";
import { deferUntilRevealed } from "@/components/home-v2/runtime/core/tasks";
import { steadyHeight, scrolledWithin, viewHeight, viewWidth } from "./frame-size";

const ps = { targetRotationX: 0, targetRotationY: 0, lastPointerMoveTime: 0 },
  sg = { pointerIdleThreshold: 1e3, easingFactor: 0.1 },
  OT = 0.0785;
let NT = 0,
  UT = 0;
function BT(s) {
  const e = s.touches ? s.touches[0].clientX : s.clientX,
    t = s.touches ? s.touches[0].clientY : s.clientY,
    n = e - NT,
    i = t - UT;
  ((NT = e), (UT = t));
  const r = n * 8e-4,
    o = i * 8e-4,
    a = Math.hypot(o, r),
    l = a > 0 ? (OT * Math.tanh(a / OT)) / a : 0;
  ((ps.targetRotationY = r * l), (ps.targetRotationX = o * l), (ps.lastPointerMoveTime = Date.now()));
}
function zT() {
  ((ps.targetRotationX = 0), (ps.targetRotationY = 0));
}
let Dt;
const C0 = { value: 1 },
  IW = 0.6,
  HT = 0.05,
  GT = 0.5;
e2((s, e, ...t) => {
  if (s === "warn" && e.includes("Program Info Log")) {
    const n = t
      .map(String)
      .join(
        `
`,
      )
      .split(
        `
`,
      )
      .map((i) => i.trim())
      .filter(Boolean);
    if (n.length && n.every((i) => i.includes("warning X4122"))) return;
  }
  (console[s] || console.log)(e, ...t);
});
let Nt = null,
  PL = !1;
function kW(s, e) {
  ((Nt = s), (PL = e));
}
const Qi = Yn.getInstance();
let Em,
  LL,
  rg = null,
  Mu,
  tn,
  Lt,
  ce,
  Jo,
  Je,
  Rt,
  an;
const IL = 3.2,
  kr = new wP({ onlyMoving: !0 }),
  Sr = { ...yP(), ...kr.uniforms, uWave: { value: new B(0, 0, -1) } };
let Fs = null,
  Lr = null;
const rf = 1;
let ja = 1,
  Tm = null;
const Mb = [4, 9],
  DW = 0.5,
  FW = 0.9,
  OW = 0.2,
  NW = 12;
let VT = 0,
  WT = 0,
  Rd = null;
const Gr = { size: new B(), canvas: new be() };
let og,
  Ri,
  dl,
  P0,
  ka = null,
  L0 = null,
  Co = null,
  Eu = null,
  s1 = 1;
const UW = 0.65;
let kL = !1;
const BW = 0.3,
  zW = 0.6;
let I0 = 0,
  Ta = null,
  Bf = null,
  bi = null;
const HW = `precision highp float;
uniform sampler2D map;
uniform vec2 pointer;     // the background's eased pointer, 0..1, y up
uniform float interaction; // how fast it moves, 0..1
uniform float time;
uniform float scroll;     // the scroll's speed, 0..1, eased
varying vec2 vUv;
#define LENS_TEX(uv) texture2D(map,uv)
#define LENS_KEEP
${kv}
${Bw}
void main(){
    gl_FragColor=vec4(lensSample(vUv,pointer,interaction,scroll,time).rgb,1.);
}`,
  DL = `precision highp float;
uniform sampler2D map;
uniform vec2 pointer;
uniform float interaction;
uniform float time;
uniform float scroll;
uniform float amount;
varying vec2 vUv;
#define LENS_TEX(uv) texture2D(map,uv)
${kv}
${Bw.replace("float bend=lensBend(uv,pointer,interaction,scroll,time);", "float bend=lensBend(uv,pointer,interaction,scroll,time)*amount;")}
void main(){
    gl_FragColor=lensSample(vUv,pointer,interaction,scroll,time);
}`,
  GW = 1,
  FL = 0.35;
let Aa, nr;
const VW = 0.9,
  WW = 0.45,
  qW = 2.04,
  qT = 0.17,
  XT = 0.34,
  /** Telefonda dağılma + beyazın açılması (ekran boyu): yazı bir iki parmak hareketinde okunur olsun. Yazının sabitlenmesiyle (statement.ts `RoTouch`) birlikte ayarlanır: aboutTo, bölümün doğal yerinden önce bitmemeli. */
  TOUCH = { span: 1.2, wave: 0.08, about: 0.15 };
function Eb(s) {
  const touch = isTouchLayout(),
    e = (n) => VW + (n - WW) / s,
    t = (touch ? TOUCH.span : qW) / s,
    wave = touch ? TOUCH.wave : qT,
    about = touch ? TOUCH.about : XT;
  return { breakFrom: e(0), breakTo: e(0) + t, waveFrom: e(wave), waveTo: e(wave) + t, aboutFrom: e(about), aboutTo: e(about) + t };
}
let ag = 0;
const XW = 0.55,
  YW = 1.2;
let lg = 0;
const Tb = 150;
function $W(s, e, t) {
  let n = !1;
  (s.forEach((i) => {
    const r = i._awkRevealHold || 0,
      o = i._awkRevealRoom || 0,
      box = i.getBoundingClientRect(),
      a = box.top - r;
    if (t > 0) {
      const c = Math.max(0, Math.round(t - (a + window.scrollY - o)));
      Math.abs(c - o) > 1 && ((i._awkRevealRoom = c), (i.style.marginTop = c ? `${c}px` : ""), (n = !0));
    }
    const l = e && !n ? -Math.max(0, a) : 0,
      moved = Math.abs(l - r) > 0.25 || (!l && r);
    moved && ((i._awkRevealHold = l), (i.style.translate = l ? `0 ${l.toFixed(1)}px` : ""));
    // Yazmadan sonraki yeri hesapla: jW aynı öğeyi yeniden ölçüp layout'u zorlamasın (yazılan değer 0,1 px'e yuvarlı).
    i._awkRevealAt = n ? null : { left: box.left, top: moved ? box.top - Math.round(r * 10) / 10 + Math.round(l * 10) / 10 : box.top };
  }),
    n && requestAnimationFrame(() => wt.refresh()));
}
const Mo = 30,
  Am = Mo * 0.8660254,
  YT = 60,
  $T = 50,
  KW = (s, e) => {
    const t = Math.sin(s * 127.1 + e * 311.7) * 43758.5453;
    return t - Math.floor(t);
  };
/**
 * Telefonda bölüm kodla değil CSS `sticky` ile yerinde durur (kaydırma ayrı iş parçacığında: her karede geri itilen öğe
 * titrer). Bölüm açılmanın başladığı yere çekilir, `.about__pin` açılma boyunca (`--reveal-room`) ekranda sabit kalır.
 */
function holdBySticky(sections, from, to) {
  if (!(to > 0)) return;
  let changed = false;
  sections.forEach((el) => {
    const margin = el._awkRevealRoom || 0,
      place = el.getBoundingClientRect().top + window.scrollY - margin,
      next = Math.round(from - place),
      stay = Math.round(to - from);
    if (Math.abs(next - margin) > 1) ((el._awkRevealRoom = next), (el.style.marginTop = `${next}px`), (changed = true));
    if (el._awkRevealStay !== stay) ((el._awkRevealStay = stay), el.style.setProperty("--reveal-room", `${stay}px`), (changed = true));
  });
  changed && requestAnimationFrame(() => wt.refresh());
}
function jW(s, e, t, n, from) {
  const i = Si("[data-orb-reveal]");
  if (!i.length) return;
  const touch = isTouchLayout();
  touch ? holdBySticky(i, s ? from : n, n) : $W(i, s && e > 0 && e < 1, n);
  const r = !s || e >= 1,
    o = s && e <= 0,
    a = viewWidth(),
    l = viewHeight();
  let c = null;
  if (!r && !o && !touch) {
    const h = t - YT,
      d = a / 2,
      f = l / 2;
    c = [];
    const p = (m, g, v, _) => Math.hypot(m - d, g - f) + (KW(v, _) - 0.5) * $T < h;
    for (let m = 0; m * Am < l; m++) {
      const g = (m % 2) / 2,
        v = m * Am,
        _ = v + Am;
      if (Math.min(Math.abs(v - f), Math.abs(_ - f)) > h + $T && !(v <= f && _ >= f)) continue;
      const x = Math.floor(-g) - 1,
        b = Math.ceil(a / Mo - g) + 1;
      let S = null;
      const T = () => {
        S && (c.push(S), (S = null));
      };
      for (let E = x; E <= b; E++)
        for (const w of [0, 1]) {
          const A = (E + g + 0.5 + w * 0.5) * Mo,
            R = v + Am * (w ? 2 / 3 : 1 / 3);
          if (!p(A, R, E * 2 + w, m)) {
            T();
            continue;
          }
          const L = w ? (E + g + 1) * Mo : (E + g) * Mo,
            I = (E + g + 0.5) * Mo,
            O = (E + g + 1) * Mo,
            k = w ? (E + g + 1.5) * Mo : (E + g + 0.5) * Mo;
          S ? ((S.br = O), (S.tr = k)) : (S = { yb: v, yt: _, bl: L, tl: I, br: O, tr: k });
        }
      T();
    }
  }
  const u = s && !r && !o;
  (i.forEach((h) => {
    ((h._awkCopies = u),
      (h._awkOrbReveal = u
        ? { x: a / 2, y: l / 2, reach: t - YT, height: l, lens: s1 }
        : o
          ? { x: a / 2, y: l / 2, reach: -1e6, height: l }
          : null));
  }),
    i.forEach((h) => {
      let d = "";
      // Telefonda açılırken görünen her şey canvas'ta (yüzey + yazı kopyaları); DOM açılma bitene dek kırpılı durur.
      if (o || (touch && u)) d = "polygon(0 0, 0 0, 0 0)";
      else if (c) {
        const p = h._awkRevealAt || h.getBoundingClientRect(),
          m = (_) => (_ - p.left).toFixed(1),
          g = (_) => (l - _ - p.top).toFixed(1),
          v = c.map((_) => `M${m(_.bl)} ${g(_.yb)}L${m(_.br)} ${g(_.yb)}L${m(_.tr)} ${g(_.yt)}L${m(_.tl)} ${g(_.yt)}Z`).join("");
        d = v ? `path("${v}")` : "polygon(0 0, 0 0, 0 0)";
      }
      h._awkOrbClip !== d && ((h._awkOrbClip = d), (h.style.clipPath = d));
      const f = o || (u && e < 0.5);
      h.hasAttribute("data-revealing") !== f && h.toggleAttribute("data-revealing", f);
    }));
}
let k0 = 0;
const of = { y: 0, z: 0 };
let Rr = 0,
  ad = !1,
  KT = 0;
const JW = 0.035,
  ZW = 0.08,
  QW = 0.5;
let Ab = 0,
  Rb = 0;
const Bv = 1.6,
  eq = 1.4,
  OL = !1,
  tq = [new np(Bv, isLowPower ? 24 : 32)];
let nq = 0,
  pu;
try {
  if (((pu = document.querySelector("canvas.webgl")), pu == null || pu.setAttribute("aria-hidden", "true"), !pu))
    throw new Error("Canvas element not found");
} catch (s) {
  console.error("Error initializing canvas:", s);
}
let Tu;
try {
  if (((Tu = document.querySelector(".canvas-container")), !Tu)) throw new Error("Container element not found");
} catch (s) {
  console.error("Error initializing container:", s);
}
const zs = {
  get width() {
    try {
      return Tu ? Tu.clientWidth : window.innerWidth;
    } catch (s) {
      return (console.error("Error getting viewport width:", s), window.innerWidth);
    }
  },
  get height() {
    try {
      return Tu ? Tu.clientHeight : window.innerHeight;
    } catch (s) {
      return (console.error("Error getting viewport height:", s), window.innerHeight);
    }
  },
  get aspectRatio() {
    try {
      return this.width / this.height;
    } catch (s) {
      return (console.error("Error calculating aspect ratio:", s), 1);
    }
  },
};
let ia,
  D0 = !1;
/** Telefonda orb'un dağılma aralığı (ekran boyu), data-orb-range yerine: yazı kısa sabitlendiği için her sayfada aynı, araya boş karanlık ekran girmesin. */
const TOUCH_ORB_RANGE = 2;
const jT = 0.9,
  JT = 25,
  iq = 4,
  ZT = 0.15,
  dn = { x: 0, y: 0, targetX: 0, targetY: 0, rest: null, beta: 0, gamma: 0, last: 0 };
/** Telefonun eğimi, yumuşatılmış, -1…1 (x: sağa-sola, y: öne-arkaya). Sensör ya da izin yoksa 0. */
function getDeviceTilt() {
  return dn;
}
function sq(s) {
  s.beta == null || s.gamma == null || (QT(), (dn.beta = s.beta), (dn.gamma = s.gamma), dn.rest ?? (dn.rest = { beta: s.beta, gamma: s.gamma }));
}
function rq(s) {
  var i;
  if (!Lt || !dn.rest) return;
  const e = dn.last ? Math.min(0.1, (s - dn.last) / 1e3) : 0;
  dn.last = s;
  const t = hv2Root().classList.contains("reduce-motion");
  ((dn.rest.beta += (dn.beta - dn.rest.beta) * (1 - Math.exp(-e * ZT))),
    (dn.rest.gamma += (dn.gamma - dn.rest.gamma) * (1 - Math.exp(-e * ZT))),
    (dn.targetX = t ? 0 : Tt.clamp((dn.gamma - dn.rest.gamma) / JT, -1, 1)),
    (dn.targetY = t ? 0 : Tt.clamp((dn.beta - dn.rest.beta) / JT, -1, 1)));
  const n = 1 - Math.exp(-e * iq);
  ((dn.x += (dn.targetX - dn.x) * n),
    (dn.y += (dn.targetY - dn.y) * n),
    (Lt.position.x = dn.x * jT),
    (Lt.position.y = -dn.y * jT),
    (i = Dt == null ? void 0 : Dt.tilt) == null || i.call(Dt, dn.x, dn.y));
}
let NL = !1,
  cg = !0,
  Cb = new $n();
function QT() {
  !ia || D0 || (ia.listen(), (NL = !0), (ia.enabled = !0), (D0 = !0), (cg = !0));
}
function aq() {
  // İzin istenmez (iOS ilk dokunuşta pencere açıyor): sensör verisi kendiliğinden gelen cihazda eğim çalışır, gelmeyende 0 kalır.
  if (PL && "ondeviceorientation" in window) ((ia = new Q8(Je)), (ia.enabled = !1), window.addEventListener("deviceorientation", sq));
}
function lq(s) {
  ((Em = new Tv()),
    s.initThreeJSLoading(Em),
    (rg = (e) => s.updateAssetBytes(e)),
    (Em.onLoad = () => {
      (rn.getInstance().switchCursorStyle("default"), dq(), Ac());
      const start = () => (pq(), s.hide());
      warm ? Promise.race([warm, new Promise((e) => setTimeout(e, 4e3))]).then(start) : start();
    }),
    (LL = new m4(Em)));
}
function cq() {
  try {
    if (
      ((tn = new ss()),
      (tn.fog = new $f(Nt.active.scene.fogColor, Nt.active.scene.fogNear, Nt.active.scene.fogFar)),
      (Lt = new qn(75, zs.aspectRatio, 0.1, 100)),
      (Lt.position.z = 7),
      JL(),
      // Ekrana çizim her cihazda yumuşatılır (footer amblemi telefonda tırtıklı kalıyordu); telefonda kapalı olan, ara hedeflerin MSAA'sı.
      (ce = new rp({ antialias: !0, alpha: !0, precision: Nt.active.performance.precision, canvas: pu })),
      ce.setSize(zs.width, zs.height),
      ce.setPixelRatio(Nt.active.performance.pixelRatio),
      (ce.outputColorSpace = Fn),
      ce.setClearColor(0, 1),
      (ce.toneMapping = Nt.active.scene.toneMapping ?? Dr),
      (ce.toneMappingExposure = Nt.active.scene.toneMappingExposure ?? 1),
      (C0.value = Nt.active.enableBrightness ? Nt.active.effects.brightnessRange[0] : 1),
      (ce.domElement.style.filter = Nt.active.enableBlur ? `blur(${Nt.active.effects.blurRange[0]}px)` : ""),
      (Dt = DH({ Vector2: be, Vector3: B })),
      (og = new ss()),
      (Ri = new ua(-1, 1, 1, -1, 0, 1)),
      og.add(
        new Ct(
          new Mi(2, 2),
          new un({ uniforms: Dt.uniforms.background, vertexShader: tl, fragmentShader: eg, depthTest: !1, depthWrite: !1 }),
        ),
      ),
      TH)
    ) {
      const s = ce.getDrawingBufferSize(new be());
      ((Jo = new w4(ce, new zn(s.x, s.y, { type: An, samples: Nt.active.performance.antialias ? 4 : 0 }))), Jo.addPass(new eE(og, Ri)));
      const e = new eE(tn, Lt);
      ((e.clear = !1),
        (e.clearDepth = !0),
        Jo.addPass(e),
        Jo.addPass(new dP({ uniforms: Dt.uniforms.post, vertexShader: tl, fragmentShader: EH }, "sceneTexture")));
    } else {
      ((ce.autoClear = !1), (dl = new zn(1, 1, { type: An, depthBuffer: !1 })), (P0 = new ss()));
      const s = Dt.uniforms.post;
      ((bi = {
        map: { value: dl.texture },
        pointer: s.pointer,
        interaction: s.interaction,
        time: { value: 0 },
        scroll: { value: 0 },
        lensPx: { value: new be(1 / window.innerWidth, 1 / window.innerHeight) },
      }),
        P0.add(new Ct(new Mi(2, 2), new un({ uniforms: bi, vertexShader: tl, fragmentShader: HW, depthTest: !1, depthWrite: !1 }))));
    }
    (jL(),
      LL.load(
        "/v2/textures/hdr_map.exr",
        (s) => {
          try {
            ((Mu = s),
              (Mu.mapping = vc),
              (Mu.colorSpace = On),
              (tn.environment = Mu),
              (tn.background = null),
              (tn.backgroundRotation.y = 0),
              (tn.backgroundRotation.x = 0),
              (tn.backgroundIntensity = Nt.active.scene.backgroundIntensity),
              (tn.environmentIntensity = Nt.active.scene.environmentIntensity),
              requestAnimationFrame(() => {
                try {
                  Ac();
                } catch (e) {
                  console.error("Error in scroll initialization:", e);
                }
              }));
          } catch (e) {
            console.error("Error in texture processing:", e);
          }
        },
        (s) => (rg == null ? void 0 : rg(s)),
        (s) => {
          console.error("An error occurred while loading the EXR:", s);
        },
      ));
  } catch (s) {
    console.error("Error in initThreeScene:", s);
  }
}
/** Nokta boyu cihaz pikseliyle verilir; telefonda çözünürlük düşünce tozlar irileşmesin. */
const POINT_SCALE = isLowPower ? Math.min(window.devicePixelRatio, 1.5) / Math.min(window.devicePixelRatio, 2) : 1;
function uq() {
  try {
    const s = Nt.active.particles.count,
      e = new Pt(),
      t = new Float32Array(s * 3),
      n = new Float32Array(s),
      i = new Float32Array(s);
    for (let c = 0; c < s; c++) {
      const u = Nt.active.particles.radius,
        h = Math.random() * Math.PI * 2,
        d = Math.acos(Math.random() * 2 - 1),
        f = u * Math.sin(d) * Math.cos(h),
        p = u * Math.sin(d) * Math.sin(h),
        m = u * Math.cos(d);
      ((t[c * 3] = f),
        (t[c * 3 + 1] = p),
        (t[c * 3 + 2] = m),
        (n[c] = Math.random() * (Nt.active.particles.opacity.max - Nt.active.particles.opacity.min) + Nt.active.particles.opacity.min),
        (i[c] = Math.random()));
    }
    (e.setAttribute("position", new sn(t, 3)), e.setAttribute("opacity", new sn(n, 1)), e.setAttribute("seed", new sn(i, 1)));
    const r = `
            attribute float opacity;
            attribute float seed;
            varying float vOpacity;
            varying float vSeed;
            uniform float lensOn;
            uniform vec2 lensPointer;
            uniform float lensInteraction;
            uniform float lensScroll;
            uniform float lensTime;
            ${kv}

            void main() {
                vOpacity = opacity;
                vSeed = seed;
                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                // Drawn at the shader flakes' size (about 9 x 5 px); depth scaling is unchanged.
                gl_PointSize = ${(0.35 * POINT_SCALE).toFixed(4)} * (270.0 / -mvPosition.z); // Adjust size based on distance
                gl_Position = projectionMatrix * mvPosition;
                if (lensOn > 0.5 && gl_Position.w > 0.0) {
                    vec2 at = gl_Position.xy / gl_Position.w * 0.5 + 0.5;
                    vec2 uv = at;
                    float bend = 0.0;
                    for (int i = 0; i < 3; i++) {
                        bend = lensBend(uv, lensPointer, lensInteraction, lensScroll, lensTime);
                        uv = 0.5 + (at - 0.5) / (1.0 - bend);
                    }
                    gl_Position.xy = (uv * 2.0 - 1.0) * gl_Position.w;
                    gl_PointSize /= 1.0 - bend;
                }
            }
        `,
      o = `
            varying float vOpacity;
            varying float vSeed;
            uniform float u_appear;
            uniform float u_time;

            float hash(float n) { return fract(sin(n * 91.3458) * 47453.5453); }

            void main() {
                float turn = vSeed * 6.283;
                vec2 local = gl_PointCoord - vec2(0.5);
                local = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * local;
                float shape = smoothstep(0.46, 0.08, length(local * vec2(1.0, 1.7)));
                float angle = turn + u_time * (0.08 + hash(vSeed + 4.1) * 0.13);
                vec3 facet = normalize(vec3(cos(angle) * 0.72, sin(angle) * 0.72, 0.69));
                vec3 light = normalize(vec3(-0.3, 0.5, 0.8));
                float glint = pow(max(dot(light, facet), 0.0), 18.0);
                gl_FragColor = vec4(vec3(0.92) * (0.3 + glint * 2.8), shape * vOpacity * u_appear);
            }
        `,
      a = new un({
        vertexShader: r,
        fragmentShader: o,
        transparent: !0,
        blending: Rg,
        depthWrite: !1,
        uniforms: {
          u_appear: { value: 0 },
          u_time: { value: 0 },
          lensOn: { value: 0 },
          lensPointer: { value: new be(0.5, 0.5) },
          lensInteraction: { value: 0 },
          lensScroll: { value: 0 },
          lensTime: { value: 0 },
        },
      });
    return new dv(e, a);
  } catch (s) {
    return (console.error("Error creating dust particles:", s), null);
  }
}
function hq() {
  Nt.active.particles.enable && ((an = uq()), tn.add(an));
}
function dq() {
  (Je && (tn.remove(Je), Je.geometry.dispose(), Je.material.dispose()), hq());
  const s = `
            uniform float u_time;
            varying vec2 vUv;
            varying vec3 vNormal;
            varying vec3 vReflect;
            uniform float u_soundIntensity;
            uniform float u_beat; // a swell on cue, as if it heard a sound (the reveal's push, spinOrb)

            float random(in vec2 st) {
                return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
            }

            float noise(in vec2 st) {
                vec2 i = floor(st);
                vec2 f = fract(st);

                float a = random(i);
                float b = random(i + vec2(1.0, 0.0));
                float c = random(i + vec2(0.0, 1.0));
                float d = random(i + vec2(1.0, 1.0));

                vec2 u = f * f * (3.0 - 2.0 * f);

                return mix(a, b, u.x) +
                    (c - a) * u.y * (1.0 - u.x) +
                    (d - b) * u.x * u.y;
            }

            void main() {
                vUv = uv;
                vec3 pos = position;
                float displacement = noise(pos.xy * 2.0 + u_time * 0.5);

                // Calculate distances from the center
                float distFromCenter = length(pos.xy);

                // Influence factors based on position relative to the geometry center
                float influence = smoothstep(0.0, 1.0, distFromCenter); // General influence for all vertices

                // Displace position based on the influences and sound intensities
                pos += normalize(pos) * ((influence * (u_soundIntensity + u_beat))) * displacement * 0.1; // Scale the displacement for visual effect

                vNormal = normalize(normalMatrix * normal);
                vec4 viewPosition = modelViewMatrix * vec4(pos, 1.0);
                vReflect = reflect(viewPosition.xyz, vNormal);
                gl_Position = projectionMatrix * viewPosition;
            }
        `,
    e = `
        uniform sampler2D envMap; // Use sampler2D for equirectangular
        uniform float u_rotationY; // Add a uniform for rotation
        uniform float u_rotationX; // Add a uniform for rotation
        uniform float u_alpha;
        uniform float u_brightness;
        uniform float u_hoverFade; // the hover's fade (hoverFade): the wireframe comes back as it fades
        uniform float u_time; // (its noise's clock: the triangles' twinkle as the orb breaks)
        // Reflection appearance controls (set via config.active.sphere)
        uniform float u_reflectionBrightness; // 1.0 = no change, 0.5 = half as bright
        uniform float u_reflectionContrast;   // 1.0 = no change, >1.0 = more contrast
        uniform sampler2D u_project;   // Piton: proje sayfası, kürenin içinden görünen ekran görüntüsü
        uniform vec2 u_projectFit;     // görüntünün küreyi kaplama oranı (x: en/boy düzeltmesi, y: yakınlık)
        uniform vec2 u_projectAt;      // görüntüde kürenin ortasına gelen nokta
        uniform float u_projectRows;   // Piton: projeler sayfası, görüntü yerine bu kadar sıralı ekran görüntüsü duvarı (0: tek görüntü)
        uniform float u_projectFlow;   // duvarın aktığı yol; komşu sıralar ters yöne gider
        vec2 wallUv(vec2 uv) {
            if (u_projectRows < 0.5) return uv;
            return uv + vec2((mod(floor(uv.y * u_projectRows), 2.0) * 2.0 - 1.0) * u_projectFlow, 0.0);
        }
        uniform float u_projectMix;    // 0: anasayfa küresi (görüntü yok)
        uniform float u_projectLight;  // küre büyürken görüntü kararır: üstüne gelen cümle okunur
        uniform float u_bleed; // the light rising at the end of a page (awkShaderBackground.js, bleed): caught on the lower rim
        varying vec3 vNormal;
        varying vec3 vReflect;
        ${g0}
        ${Ny}

        void main() {
            // The entrance: the orb's lines show once their triangle has arrived (see ORB_REVEAL_SECONDS); under the
            // pointer's trail they step aside for the solid orb (AWK_SOLID: drawn only there).
            vec2 cell, cc;
            float grid;
            // Breaking, the triangles near the mouse are moved away from it, each whole (awkWarpRing, cursorField).
            if (uFlip > 0.5) {
                awkWarpRing(awkFront());
                if (awkGap) discard;
            }
            float n = awkTriangle(cell, cc, grid);
            float hover = awkHover(cell, cc);
            // A triangle fills in solid, then the wireframe develops over it (the solid gives way as it does).
            float a = awkFront();
            float solid = smoothstep(n + 0.08, n + 0.24, a);
            float wire = smoothstep(n + 0.16, n + 0.46, a);
            #ifdef AWK_PROJECT
            float fill = solid * u_projectMix;
            #elif defined(AWK_SOLID)
            float fill = solid * max(1.0 - wire, hover);
            #else
            float fill = wire * (1.0 - hover * u_hoverFade) * (1.0 - 0.72 * u_projectMix);
            #endif
            // Breaking (uFlip): each triangle shrinks into its centre as it goes, at its own moment, twinkling
            // (awkLeaving, awkShrunk, awkTwinkle; u_time runs at about 3 a second).
            if (uFlip > 0.5) {
                float q = awkLeaving(cell, n, a);
                if (q <= 0.0 || awkShrunk(awkLeavingSize(cell, q, u_time * 0.33)) < 0.0) discard;
                fill *= awkTwinkle(cell, q, u_time * 0.33);
            }
            if (fill <= 0.0) discard;
            vec3 normal = normalize(vNormal);

            // Calculate the reflection vector
            vec3 reflectedVector = reflect(normalize(cameraPosition), normal);

            // First rotate around Y-axis
            float cosY = cos(u_rotationY);
            float sinY = sin(u_rotationY);
            mat3 rotationMatrixY = mat3(
                cosY, 0.0, sinY,
                0.0, 1.0, 0.0,
                -sinY, 0.0, cosY
            );
            reflectedVector = rotationMatrixY * reflectedVector;

            // Then rotate around X-axis
            float cosX = cos(u_rotationX);
            float sinX = sin(u_rotationX);
            mat3 rotationMatrixX = mat3(
                1.0, 0.0, 0.0,
                0.0, cosX, -sinX,
                0.0, sinX, cosX
            );
            reflectedVector = rotationMatrixX * reflectedVector;

            // Convert reflection vector to UV coordinates
            vec2 uv = vec2(atan(reflectedVector.z, reflectedVector.x) / (2.0 * 3.14159) + 0.5,
                    acos(reflectedVector.y) / 3.14159);

            // Sample the equirectangular texture
            vec3 reflectedColor = texture2D(envMap, uv).xyz;

            // Apply brightness (simple multiply)
            reflectedColor *= u_reflectionBrightness;

            // Apply contrast: pivot around 0.5 in each channel.
            // contrast=1.0 → no change; >1.0 → darker darks / brighter brights.
            reflectedColor = (reflectedColor - 0.5) * u_reflectionContrast + 0.5;
            reflectedColor = max(reflectedColor, 0.0); // clamp negatives

            // Define a base color for chrome
            vec3 baseColor = vec3(0.9, 0.9, 0.9); // Light gray for chrome

            // Calculate the chrome color based on the normal's y component
            vec3 chromeColor = mix(baseColor, reflectedColor, smoothstep(0.0, 10.0, normal.y));

            // Mix with reflected color to enhance reflectivity
            vec3 finalColor = mix(chromeColor, reflectedColor, 0.9); // Higher weight for reflections

            // The end of a page's light curtains, rising from below: caught along the silhouette (edge-on), more on its
            // lower parts (at the footer only its upper half shows, so the whole visible arc catches some).
            finalColor += vec3(0.88, 0.91, 0.96) * u_bleed * 0.55 * pow(1.0 - abs(normal.z), 2.0) * (0.6 - 0.4 * normal.y);

            #ifdef AWK_PROJECT
            // Cam küre: merkezde görüntü düz, kenara doğru bükülür ve renkleri ayrışır; kenarda yansıma baskın.
            float rim = 1.0 - abs(normal.z);
            float bulge = u_projectFit.y * (0.72 + 0.55 * rim * rim);
            vec2 look = normal.xy * bulge * vec2(u_projectFit.x, 1.0) + vec2(sin(u_rotationY), -sin(u_rotationX)) * 0.04;
            vec2 part = normal.xy * rim * rim * 0.05;
            vec3 shot = vec3(
                texture2D(u_project, wallUv(u_projectAt + look - part)).r,
                texture2D(u_project, wallUv(u_projectAt + look)).g,
                texture2D(u_project, wallUv(u_projectAt + look + part)).b);
            float edge = smoothstep(0.35, 1.0, rim);
            vec3 glass = shot * u_projectLight * (1.0 - 0.85 * edge) + reflectedColor * (0.16 + 0.9 * edge);
            gl_FragColor = vec4(glass, u_alpha * fill);
            #else
            gl_FragColor = vec4(finalColor * u_brightness, u_alpha * fill);
            #endif
        }
        `,
    t = `
        uniform float u_alpha;
        uniform float u_time;
        uniform vec3 uWave;
        varying vec3 vNormal;
        ${g0}
        ${Ny}

        void main() {
            vec2 cell, cc;
            float grid;
            if (uFlip > 0.5) {
                awkWarpRing(awkFront());
                if (awkGap) discard;
            }
            float n = awkTriangle(cell, cc, grid);
            float a = awkFront();
            if (a < n) discard;
            // Breaking (uFlip): as the orb's own lines, each triangle shrinks into its centre as it goes, twinkling;
            // its lines are the smaller triangle's.
            float twinkle = 1.0;
            if (uFlip > 0.5) {
                float q = awkLeaving(cell, n, a);
                float shrunk = q > 0.0 ? awkShrunk(awkLeavingSize(cell, q, u_time * 0.33)) : -1.0;
                if (shrunk < 0.0) discard;
                grid = shrunk;
                twinkle = awkTwinkle(cell, q, u_time * 0.33);
            }
            float front = 1.0 - smoothstep(n, n + 0.06, a);
            float wireOn = smoothstep(n + 0.03, n + 0.07, a);
            float fill = smoothstep(n + 0.08, n + 0.24, a);
            // Under the pointer's trail (where the solid orb shows): a bright line where a triangle is turning, and a
            // faint mesh over the rest.
            float hover = awkHover(cell, cc);
            front = max(front, hover * (1.0 - hover) * 4.0);
            float outline = smoothstep(0.55, 0.95, 1.0 - abs(normalize(vNormal).z)) * 0.55 * max(wireOn - fill, 0.0);
            float lines = max(grid * ((1.0 - fill) * 0.3 + front * 0.5 + hover * 0.12), outline);
            // The background's wave at the hero's end (uWave), over the orb as well as behind it, on its triangles still
            // there: the grid's lines bright where the front passes, dimming over its trail (as awkShaderBackground.js
            // draws it).
            if (uWave.z >= 0.0) {
                float lag = uWave.z - length(cc - uWave.xy) + (awkHash(cell) - 0.5) * 60.0;
                if (lag > 0.0) lines = max(lines, grid * ((1.0 - smoothstep(0.0, 24.0, lag)) * 0.9 + (1.0 - smoothstep(0.0, 260.0, lag)) * 0.35));
            }
            lines *= twinkle;
            if (lines <= 0.003) discard;
            gl_FragColor = vec4(vec3(0.75), lines * u_alpha);
        }
        `;
  Rt = new un({
    uniforms: {
      u_time: { value: 0 },
      u_soundIntensity: { value: 0.5 },
      u_beat: { value: 0 },
      envMap: { value: Mu },
      u_rotationY: { value: 0 },
      u_rotationX: { value: 0 },
      u_alpha: { value: 1 },
      u_brightness: C0,
      u_hoverFade: { value: 1 },
      u_reflectionBrightness: { value: Nt.active.sphere.reflectionBrightness },
      u_reflectionContrast: { value: Nt.active.sphere.reflectionContrast },
      u_bleed: { value: 0 },
      u_project: { value: null },
      u_projectFit: { value: new be(1, 0.5) },
      u_projectAt: { value: new be(0.5, 0.5) },
      u_projectRows: { value: 0 },
      u_projectFlow: { value: 0 },
      u_projectMix: { value: 0 },
      u_projectLight: { value: 1 },
      ...Sr,
    },
    vertexShader: s,
    fragmentShader: e,
    side: Us,
    transparent: !0,
    wireframe: !0,
  });
  const n = tq[nq];
  ((Je = new Ct(n, Rt)),
    (Je.position.y = 0),
    (Je.position.z = FL),
    (Je.frustumCulled = !1),
    tn.add(Je),
    (Fs = new Ct(
      n,
      new un({
        uniforms: {
          u_time: Rt.uniforms.u_time,
          u_soundIntensity: Rt.uniforms.u_soundIntensity,
          u_beat: Rt.uniforms.u_beat,
          u_alpha: Rt.uniforms.u_alpha,
          ...Sr,
        },
        vertexShader: s,
        fragmentShader: t,
        transparent: !0,
        depthWrite: !1,
        side: Us,
      }),
    )),
    (Fs.frustumCulled = !1),
    (Fs.visible = !1),
    Je.add(Fs),
    (Lr = new Ct(n, new un({ uniforms: Rt.uniforms, vertexShader: s, fragmentShader: e, defines: { AWK_SOLID: 1 }, transparent: !0 }))),
    (Lr.frustumCulled = !1),
    (Lr.visible = !1),
    (Lr.renderOrder = 1),
    (Fs.renderOrder = 2),
    (Pj = new Ct(n, new un({ uniforms: Rt.uniforms, vertexShader: s, fragmentShader: e, defines: { AWK_PROJECT: 1 }, transparent: !0, depthWrite: !1 }))),
    (Pj.frustumCulled = !1),
    (Pj.renderOrder = -1),
    (Pj.visible = !1),
    Je.add(Pj),
    loadOrbProject(),
    Lr.layers.set(rf),
    Fs.layers.set(rf),
    Jo && Lt.layers.enable(rf),
    Je.add(Lr));
  const i = (r) => {
    const o = canvasRect();
    kr.point({ x: r.clientX - o.left, y: r.clientY - o.top });
  };
  (window.addEventListener("pointermove", i, { passive: !0 }),
    document.documentElement.addEventListener("pointerleave", () => kr.point(null)));
  for (const r of ["pointerup", "pointercancel"])
    window.addEventListener(r, (o) => {
      o.pointerType === "touch" && kr.point(null);
    });
  (aq(), isLowPower && dl ? (warm = warmUp().catch((r) => console.warn("Shader warm-up failed:", r))) : fq(), requestAnimationFrame(() => Ac()));
}
/** Piton: kapaktaki [data-orb-project] görüntüsünü kürenin içine yükler (proje sayfaları). */
let Pj = null;
function loadOrbProject() {
  const hero = document.querySelector("[data-orb-project]"),
    src = hero?.dataset.orbProject;
  if (!src) return;
  if (src.includes(",")) return loadOrbWall(src.split(","));
  const img = new Image();
  img.onload = async () => {
    let image = img;
    if (isLowPower) {
      // Çözme çizim karesine kalmasın; telefondaki küreye 1024 px yeter.
      await img.decode().catch(() => {});
      const k = Math.min(1, 1024 / img.naturalWidth);
      ((image = document.createElement("canvas")), (image.width = Math.round(img.naturalWidth * k)), (image.height = Math.round(img.naturalHeight * k)));
      image.getContext("2d").drawImage(img, 0, 0, image.width, image.height);
    }
    const t = new OrbTexture(image);
    ((t.minFilter = OrbLinear), (t.wrapS = t.wrapT = OrbMirror), (t.generateMipmaps = !1), (t.needsUpdate = !0));
    ((Rt.uniforms.u_project.value = t), Rt.uniforms.u_projectAt.value.set(parseFloat(hero.dataset.orbFocus) || 0.5, 0.5), Rt.uniforms.u_projectFit.value.set(img.naturalHeight / img.naturalWidth, 0.7));
    Ac();
  };
  img.src = src;
}
/** Piton: virgüllü liste verilirse (projeler sayfası) küre, sıraları ters yöne akan bir ekran görüntüsü duvarı taşır. */
function loadOrbWall(list) {
  const rows = 4,
    cols = Math.floor(list.length / rows),
    k = isLowPower ? 0.5 : 1,
    w = 384 * k,
    h = 240 * k,
    gap = 12 * k,
    wall = document.createElement("canvas");
  ((wall.width = cols * (w + gap)), (wall.height = rows * (h + gap)));
  const ctx = wall.getContext("2d"),
    t = new OrbTexture(wall);
  ((ctx.fillStyle = "#0b0b0d"), ctx.fillRect(0, 0, wall.width, wall.height));
  ((t.minFilter = OrbLinear), (t.wrapS = t.wrapT = OrbRepeat), (t.generateMipmaps = !1), (t.colorSpace = ""));
  ((Rt.uniforms.u_project.value = t), Rt.uniforms.u_projectAt.value.set(0.5, 0.5), Rt.uniforms.u_projectFit.value.set(wall.height / wall.width, 0.72), (Rt.uniforms.u_projectRows.value = rows));
  const draw = async (src, i) => {
    const img = new Image();
    img.src = src;
    await img.decode().catch(() => {});
    if (!img.naturalWidth) return;
    const x = (i % cols) * (w + gap) + gap / 2,
      y = Math.floor(i / cols) * (h + gap) + gap / 2,
      part = Math.min(img.naturalWidth, (img.naturalHeight * w) / h);
    (ctx.save(), ctx.beginPath(), ctx.roundRect(x, y, w, h, 14 * k), ctx.clip());
    (ctx.drawImage(img, (img.naturalWidth - part) / 2, 0, part, img.naturalHeight, x, y, w, h), ctx.restore());
  };
  // Duvar görsel görsel değil toptan yüklenir; ağ yavaşsa inenlerle bir ara yükleme yapılır.
  const upload = () => ((t.needsUpdate = !0), ce.initTexture(t), Ac()),
    early = setTimeout(upload, 1500),
    full = Promise.allSettled(list.slice(0, rows * cols).map(draw)).then(() => (clearTimeout(early), upload()));
  // Açılış ekranı kalkarken duvar dolu olsun, ama en çok 0,8 sn beklesin.
  deferUntilRevealed(() => Promise.race([full, new Promise((r) => setTimeout(r, 800))]));
}
/** Telefon: programlar paralel derlenir, ilk çizim hepsi hazır olunca başlar (lq). */
let warm = null;
async function warmUp() {
  const t = KL(),
    size = ce.getDrawingBufferSize(new be()),
    compile = (scene, camera, target, material) => {
      (material && (t.quad.material = material), ce.setRenderTarget(target));
      const done = ce.compileAsync(scene, camera);
      return (ce.setRenderTarget(null), done);
    };
  (HL(size), GL(size));
  // Malzemenin ekrana ve hedefe ayrı programı var, compileAsync yalnız sonuncuyu bekler: sırayla.
  await compile(tn, Lt, null);
  await compile(tn, Lt, t.a);
  await Promise.all([
    compile(og, Ri, dl),
    compile(P0, Ri, null),
    compile(L0, Ri, ka),
    compile(Bf, Ri, null),
    compile(t.quadScene, Ri, t.a, t.blur),
    compile(t.quadScene, Ri, null, t.lay),
  ]);
  const hidden = [],
    mask = Lt.layers.mask;
  try {
    (tn.traverse((i) => {
      i.visible || (hidden.push(i), (i.visible = !0));
    }),
      Lt.layers.enableAll(),
      cx(tn, Lt));
  } finally {
    ((Lt.layers.mask = mask),
      hidden.forEach((i) => {
        i.visible = !1;
      }));
  }
  (cx(og, Ri), cx(L0, Ri), (t.quad.material = t.blur), cx(t.quadScene, Ri));
}
function fq() {
  if (!ce || !tn || !Lt) return;
  const s = [],
    e = Lt.layers.mask;
  try {
    (tn.traverse((i) => {
      i.visible || (s.push(i), (i.visible = !0));
    }),
      Lt.layers.enableAll(),
      ce.compile(tn, Lt));
    const t = KL();
    (ce.setRenderTarget(t.a),
      ce.compile(tn, Lt),
      (t.quad.material = t.blur),
      ce.compile(t.quadScene, Lt),
      ce.setRenderTarget(null),
      (t.quad.material = t.lay),
      ce.compile(t.quadScene, Lt),
      ce.setRenderTarget(null),
      cx(tn, Lt),
      (t.quad.material = t.blur),
      cx(t.quadScene, Ri),
      (t.quad.material = t.lay),
      (t.lay.uniforms.map.value = t.a.texture),
      (t.lay.uniforms.fade.value = 0));
    const n = ce.autoClear;
    if (((ce.autoClear = !1), ce.render(t.quadScene, Ri), bi && dl)) {
      (HL(ce.getDrawingBufferSize(new be())),
        ce.setRenderTarget(ka),
        ce.render(L0, Ri),
        ce.setRenderTarget(null),
        GL(ce.getDrawingBufferSize(new be())));
      const i = ce.getClearColor(new We()),
        r = ce.getClearAlpha();
      (ce.setRenderTarget(Ta),
        ce.setClearColor(0, 0),
        ce.clear(),
        ce.render(tn, Lt),
        ce.clear(),
        ce.setClearColor(i, r),
        ce.setRenderTarget(null),
        ce.render(Bf, Ri));
    }
    ce.autoClear = n;
  } catch (t) {
    console.warn("Shader warm-up failed:", t);
  } finally {
    (ce.setRenderTarget(null),
      (Lt.layers.mask = e),
      s.forEach((t) => {
        t.visible = !1;
      }));
  }
}
let eA = !1;
function pq() {
  eA || ((eA = !0), UL());
}
/**
 * Telefonda kare bütçesi. Boştayken ~30 fps yeter; kaydırma, dokunma, kürenin geçişleri ve sayfa nesnelerinin hareketi
 * sürerken tam hız. Bütçe aşılırsa çözünürlük bir kademe düşer, geri çıkmaz.
 */
const pace = { raf: 0, ran: 0, loaded: 0, touched: -1e9, moved: -1e9, sig: 0, sum: 0, count: 0, run: 0, runs: 0, best: 1 / 0, linked: !0 };
/** Bu adımın 60 fps karesine oranı: kare başına sabit artışlar telefonda kare atlanınca yavaşlamasın. Masaüstünde 1. */
let Fk = 1;
if (isLowPower)
  for (const s of ["pointerdown", "pointermove", "touchstart", "touchmove"])
    window.addEventListener(
      s,
      () => {
        pace.touched = performance.now();
      },
      { passive: !0 },
    );
function orbBusy(s) {
  return !!(Zi || Zo || Cs || Rr > 0 || qr > 0 || hg.value < 1 || (Rd !== null && s - Rd < IL * 1e3 + 300) || (Je && je.isTweening(Je.scale)));
}
function paceFrame(s) {
  const e = s - pace.raf;
  ((pace.raf = s), !pace.loaded && hv2Root().classList.contains("loaded") && (pace.loaded = s));
  // Kaydırırken tam hız yalnız canvas'ta sayfayla giden bir şey varken; yalnız arka plan görünüyorsa 30 fps yeter.
  const t = pace.loaded > 0 && (s - pace.loaded < 6e3 || (pace.linked && (scrolledWithin(300) || s - pace.touched < 400)) || s - pace.moved < 300 || orbBusy(s));
  if ((e > 0 && e < 250 && watchBudget(e, t && s - pace.loaded > 3e3), !t && s - pace.ran < 28)) return !1;
  return ((Fk = Tt.clamp((s - pace.ran) * 0.06, 0.25, 3)), (pace.ran = s), !0);
}
function watchBudget(s, e) {
  // rAF'ın kendisi 30 fps'e kilitliyse (iOS düşük güç modu) çözünürlük düşürmek bir şey kazandırmaz.
  ((pace.run += s), ++pace.runs === 10 && ((pace.best = Math.min(pace.best, pace.run / 10)), (pace.run = pace.runs = 0)));
  if (!e) return;
  ((pace.sum += Math.min(s, 50)), pace.count++); // tek uzun takılma ortalamayı bozmasın
  if (pace.sum < 1e3) return;
  if (pace.sum / pace.count > 22 && pace.best < 28 && ce.getPixelRatio() > 1) {
    const t = Math.max(1, ce.getPixelRatio() - 0.25);
    (ce.setPixelRatio(t), jL(), (Sr.uDpr.value = t));
  }
  pace.sum = pace.count = 0;
}
function UL(s) {
  requestAnimationFrame(UL);
  if (document.hidden || (isLowPower && !paceFrame(s ?? performance.now()))) return;
  try {
    if (
      (Qi.updateAudioData(Math.min(nr, 1 - k0), Rt),
      rq(s ?? performance.now()),
      Fq(s ?? performance.now()),
      iX(s ?? performance.now()),
      s ?? performance.now(),
      NL && ia && ia.enabled)
    )
      try {
        ia.update();
        const e = Je.quaternion.clone();
        if (cg) (Cb.copy(e), (cg = !1));
        else {
          const t = new $n().copy(Cb).invert().multiply(e),
            n = new Ks().setFromQuaternion(t, "YXZ");
          ((tn.backgroundRotation.y += n.y * Aa * 2), (tn.backgroundRotation.x += n.x * Aa * 2), Cb.copy(e));
        }
        Rt && ((Rt.uniforms.u_rotationY.value = tn.backgroundRotation.y), (Rt.uniforms.u_rotationX.value = tn.backgroundRotation.x));
      } catch (e) {
        console.error("Error updating device controls:", e);
      }
    else
      try {
        cg = !0;
        const e = Date.now() - ps.lastPointerMoveTime > sg.pointerIdleThreshold,
          t = Fk === 1 ? sg.easingFactor : 1 - Math.pow(1 - sg.easingFactor, Fk);
        (Je &&
          (e
            ? ((ps.targetRotationX = 0), (ps.targetRotationY = 0), (Je.rotation.x += 0.003 * Fk), (Je.rotation.y += 0.003 * Fk))
            : ((Je.rotation.x += ps.targetRotationX * Aa * Fk), (Je.rotation.y += ps.targetRotationY * Aa * Fk)),
          (Ab += (ps.targetRotationX * Aa - Ab) * t),
          (Rb += (ps.targetRotationY * Aa - Rb) * t),
          (Je.rotation.x += Ab * Fk),
          (Je.rotation.y += Rb * Fk)),
          (tn.backgroundRotation.y -= 0.001 * Fk),
          (tn.backgroundRotation.x -= 0),
          Rt && ((Rt.uniforms.u_rotationY.value = tn.backgroundRotation.y), (Rt.uniforms.u_rotationX.value = tn.backgroundRotation.x)));
      } catch (e) {
        console.error("Error in geometry rotation:", e);
      }
    if (an && Nt.active.particles.enable && (!isLowPower || an.visible))
      try {
        const e = an.geometry.attributes.position.array,
          t = performance.now() * Nt.active.particles.movement.speed,
          n = ps.targetRotationY * 0.5 * Fk,
          i = ps.targetRotationX * 0.5 * Fk;
        for (let o = 0; o < e.length; o += 3) {
          ((e[o] += n), (e[o + 1] += i));
          const a = Math.sin(t + e[o] * 0.1) * 0.005,
            l = Math.cos(t + e[o + 1] * 0.1) * 0.005,
            c = Math.sin(t + e[o + 2] * 0.01) * 0.005,
            u = Nt.active.particles.movement.drift * 0.5,
            h = o * 127.1 + t * 311.7;
          ((e[o] += (a + (((Math.sin(h) * 43758.5453) % 1) - 0.5) * u) * Fk),
            (e[o + 1] += (l + (((Math.sin(h + 43758.5453) * 43758.5453) % 1) - 0.5) * u) * Fk),
            (e[o + 2] += (c + (((Math.sin(h + 87517.0906) * 43758.5453) % 1) - 0.5) * u) * Fk),
            Math.abs(e[o]) > Nt.active.particles.radius && (e[o] *= -0.9),
            Math.abs(e[o + 1]) > Nt.active.particles.radius && (e[o + 1] *= -0.9),
            Math.abs(e[o + 2]) > Nt.active.particles.radius && (e[o + 2] *= -0.9));
        }
        const r = nr * Fk;
        for (let o = 0; o < e.length; o += 3) e[o + 1] += r * 0.05;
        an.geometry.attributes.position.needsUpdate = !0;
      } catch (e) {
        console.error("Error updating dust particles:", e);
      }
    Vq();
    try {
      Rt && (Rt.uniforms.u_time.value += 0.05 * Fk);
      Rt && Rt.uniforms.u_projectRows.value && !hv2Root().classList.contains("reduce-motion") && (Rt.uniforms.u_projectFlow.value = (performance.now() / 8e4) % 1);
    } catch (e) {
      console.error("Error updating shader uniforms:", e);
    }
    try {
      if (
        (Dt &&
          (Dt.setAudio(rX()),
          Dt.setTone(Qi.tone),
          Dt.setRippleOrigin(oX()),
          (Dt.uniforms.background.envTurn.value = tn.backgroundRotation.y),
          Dt.update(s)),
        an)
      ) {
        const e = (s || 0) / 1e3,
          t = Math.min(0.1, Math.max(0, e - an.material.uniforms.u_time.value));
        an.material.uniforms.u_time.value = e;
        const n = an.material.uniforms.u_appear;
        ((n.value += ((an.userData.appear ?? 0) - n.value) * (1 - Math.exp(-t * 8))), (an.visible = n.value > 0.003));
      }
      zL();
    } catch (e) {
      console.error("Error rendering scene:", e);
    }
  } catch (e) {
    console.error("Error in animate loop:", e);
  }
}
function mq() {
  const s = viewHeight();
  for (const e of Si(".surface-white, .surface-grey")) {
    const t = e.getBoundingClientRect();
    if (t.top <= 0 && t.bottom >= s && gq(e) && getComputedStyle(e).clipPath === "none") return !0;
  }
  return !1;
}
function gq(s) {
  return chainOpacity(s) >= 1;
}
let tA = 0;
function vq(s) {
  var i;
  if (!bi) return;
  const e = Math.min(0.1, Math.max(0, (s - tA) / 1e3));
  tA = s;
  const t = hv2Root().classList.contains("reduce-motion");
  ((bi.time.value = fP()), bi.lensPx.value.set(1 / h1, 1 / d1));
  const n = t ? 0 : Math.min(1, Math.abs(((i = window.lenis) == null ? void 0 : i.velocity) ?? 0) / 40);
  bi.scroll.value += (n - bi.scroll.value) * (1 - Math.exp(-e * (n > bi.scroll.value ? 8 : 2.5)));
}
const _q = 5;
let ug = 0,
  nA = 0;
function bq(s) {
  var i;
  const e = Math.min(0.1, Math.max(0, (s - nA) / 1e3));
  nA = s;
  const t = Dt == null ? void 0 : Dt.uniforms.background.bleed;
  if (!t) return;
  const n = t.value + (ug - t.value) * (1 - Math.exp(-e * _q));
  ((t.value = Math.abs(n - ug) < 0.001 ? ug : n),
    (i = Rt == null ? void 0 : Rt.uniforms) != null && i.u_bleed && (Rt.uniforms.u_bleed.value = t.value));
}
function BL(s) {
  var e;
  Co
    ? (Co.width !== s.x || Co.height !== s.y) && Co.setSize(s.x, s.y)
    : ((Co = new zn(s.x, s.y, { type: An, depthBuffer: !isLowPower })),
      (Eu = new ss()),
      Eu.add(
        new Ct(
          new Mi(2, 2),
          new un({
            uniforms: { ...bi, map: { value: Co.texture }, amount: { value: 1 } },
            vertexShader: tl,
            fragmentShader: DL,
            blending: pl,
            blendSrc: Es,
            blendDst: rs,
            blendSrcAlpha: Es,
            blendDstAlpha: rs,
            depthTest: !1,
            depthWrite: !1,
          }),
        ),
      ),
      (e = ce.compileAsync) == null ||
        e
          .call(ce, Eu, Ri)
          .then(() => {
            const t = ce.getRenderTarget(),
              n = ce.getClearColor(new We()),
              i = ce.getClearAlpha();
            (ce.setRenderTarget(Co), ce.setClearColor(0, 0), ce.clear(), ce.setClearColor(n, i), ce.setRenderTarget(null));
            const r = ce.autoClear;
            ((ce.autoClear = !1), ce.render(Eu, Ri), (ce.autoClear = r), ce.setRenderTarget(t));
            pace.ran = 0; // ekrana döngü dışında çizildi: sıradaki kare atlanmasın
          })
          .catch(() => {}));
}
function yq(s) {
  if (!(ce != null && ce.compileAsync) || !bi) return;
  BL(ce.getDrawingBufferSize(new be()));
  const e = ce.getRenderTarget();
  (ce.setRenderTarget(Co),
    ce
      .compileAsync(s, no, Gu)
      .then(() => cx(s, no))
      .catch(() => {}),
    ce.setRenderTarget(e));
}
let iA = null;
function cx(s, e) {
  if (!ce) return;
  iA ?? (iA = new zn(1, 1, { type: An }));
  const t = ce.getRenderTarget(),
    n = s.visible;
  s.visible = !0;
  try {
    (ce.setRenderTarget(iA), ce.render(s, e));
  } catch (i) {
    console.warn("Shader warm-up draw failed:", i);
  } finally {
    ((s.visible = n), ce.setRenderTarget(t));
  }
}
function xq(s) {
  BL(s);
  const e = ce.getClearColor(new We()),
    t = ce.getClearAlpha();
  (ce.setRenderTarget(Co),
    ce.setClearColor(0, 0),
    ce.clear(),
    Iq(),
    ce.setClearColor(e, t),
    ce.setRenderTarget(null),
    (Eu.children[0].material.uniforms.amount.value = s1),
    ce.render(Eu, Ri));
}
/** Kürenin ara hedefleri telefonda küçük: mercek geçişleri ve cümlenin bulanıklığı. Masaüstünde tam boy. */
const LENS_SCALE = isLowPower ? 0.75 : 1,
  BLUR_SCALE = isLowPower ? 0.5 : 1;
/** Küreyi küçük hedefe çizer; üçgen ağı gl_FragCoord'dan kurulduğu için oranı da küçülür. */
function renderOrbAt(s) {
  const e = Sr.uDpr.value;
  ((Sr.uDpr.value = e * s), ce.render(tn, Lt), (Sr.uDpr.value = e));
}
function zL() {
  if ((vq(performance.now()), bq(performance.now()), hv2Root().classList.contains("pause-3d"))) return;
  ((Ra = new Map()), (Ca = new Map()), (Oa = new Map()));
  try {
    drawScene();
  } finally {
    Ra = Ca = Oa = null;
  }
}
function drawScene() {
  if (mq()) {
    (ce.setRenderTarget(null), ce.clear(), Rm());
    return;
  }
  if (Jo) {
    (Jo.render(), Rm());
    return;
  }
  (ce.setRenderTarget(dl), ce.render(og, Ri));
  const s = Si("[data-orb-reveal]").some((e) => e._awkCopies);
  if (kL && ((Je != null && Je.visible) || s)) {
    const e = ce.getDrawingBufferSize(new be());
    (HL(e), ce.setRenderTarget(ka), ce.clear(), ce.render(L0, Ri), ce.clearDepth());
    const t = an == null ? void 0 : an.visible;
    (an && (an.visible = !1),
      renderOrbAt(LENS_SCALE),
      an && (an.visible = t),
      (bi.map.value = ka.texture),
      ce.setRenderTarget(null),
      ce.clear(),
      ce.render(P0, Ri),
      (bi.map.value = dl.texture),
      ce.clearDepth(),
      sA(),
      rA(),
      s && xq(e),
      lA(),
      Rm());
    return;
  }
  (ce.setRenderTarget(null),
    ce.clear(),
    ce.render(P0, Ri),
    ce.clearDepth(),
    sA(),
    I0 > 0 && Je != null && Je.visible ? (wq(), rA()) : ce.render(tn, Lt),
    lA(),
    Rm());
}
function sA() {
  var e;
  const s = (e = an == null ? void 0 : an.material) == null ? void 0 : e.uniforms;
  s != null &&
    s.lensOn &&
    ((s.lensOn.value = 1),
    s.lensPointer.value.copy(bi.pointer.value),
    (s.lensInteraction.value = bi.interaction.value),
    (s.lensScroll.value = bi.scroll.value),
    (s.lensTime.value = bi.time.value));
}
function rA() {
  if (!(an != null && an.visible)) return;
  const s = [];
  for (const e of tn.children) e !== an && e.visible && !e.isLight && ((e.visible = !1), s.push(e));
  (ce.render(tn, Lt),
    s.forEach((e) => {
      e.visible = !0;
    }));
}
function HL(s) {
  const e = Math.round(s.x * LENS_SCALE),
    t = Math.round(s.y * LENS_SCALE);
  ka
    ? (ka.width !== e || ka.height !== t) && ka.setSize(e, t)
    : ((ka = new zn(e, t, { type: An, samples: Nt.active.performance.antialias ? 4 : 0 })),
      (L0 = new ss()),
      L0.add(
        new Ct(
          new Mi(2, 2),
          new un({
            uniforms: { map: { value: dl.texture } },
            vertexShader: tl,
            fragmentShader: "uniform sampler2D map;varying vec2 vUv;void main(){gl_FragColor=texture2D(map,vUv);}",
            blending: ur,
            depthTest: !1,
            depthWrite: !1,
          }),
        ),
      ));
}
function wq() {
  const s = ce.getDrawingBufferSize(new be());
  GL(s);
  const e = ce.getClearColor(new We()),
    t = ce.getClearAlpha();
  (ce.setRenderTarget(Ta), ce.setClearColor(0, 0), ce.clear());
  const n = an == null ? void 0 : an.visible;
  (an && (an.visible = !1),
    renderOrbAt(LENS_SCALE),
    an && (an.visible = n),
    ce.setClearColor(e, t),
    ce.setRenderTarget(null),
    (Bf.children[0].material.uniforms.amount.value = I0),
    ce.render(Bf, Ri));
}
function GL(s) {
  const e = Math.round(s.x * LENS_SCALE),
    t = Math.round(s.y * LENS_SCALE);
  Ta
    ? (Ta.width !== e || Ta.height !== t) && Ta.setSize(e, t)
    : ((Ta = new zn(e, t, { type: An, samples: Nt.active.performance.antialias ? 4 : 0 })),
      (Bf = new ss()),
      Bf.add(
        new Ct(
          new Mi(2, 2),
          new un({
            uniforms: { ...bi, map: { value: Ta.texture }, amount: { value: 0 } },
            vertexShader: tl,
            fragmentShader: DL,
            blending: pl,
            blendSrc: Es,
            blendDst: rs,
            blendSrcAlpha: Es,
            blendDstAlpha: rs,
            depthTest: !1,
            depthWrite: !1,
          }),
        ),
      ));
}
const Gu = new ss(),
  no = new ua(0, 1, 0, -1, -1e3, 1e3),
  sa = new Set(),
  io = new be(),
  F0 = new Set();
function VL(s, e, { toneMapping: t = hr } = {}) {
  if (!(ce != null && ce.compileAsync)) return Promise.resolve();
  const n = ce.toneMapping;
  ce.toneMapping = t;
  try {
    return ce.compileAsync(s, e).catch(() => {});
  } finally {
    ce.toneMapping = n;
  }
}
function WL(s) {
  return (F0.add(s), () => F0.delete(s));
}
function ap(s, e, t = null) {
  var i;
  const n = { object: s, update: e, element: t };
  return (
    sa.add(n),
    Gu.add(s),
    (a1 = !0),
    (i = ce == null ? void 0 : ce.compileAsync) == null || i.call(ce, s, no, Gu).catch(() => {}),
    t != null && t.closest("[data-orb-reveal]") && yq(s),
    () => {
      (sa.delete(n), Gu.remove(s));
    }
  );
}
const Sq = 0.75,
  Mq = 0.25,
  Eq = 6,
  r1 = `uniform vec3 pageBend;varying vec2 vUv;varying vec2 vPagePoint;
void main(){vUv=uv;vec4 p=modelMatrix*vec4(position,1.);p/=p.w;vPagePoint=p.xy;
if(pageBend.y>0.)p.y+=pageBend.z*sin(3.1415927*clamp((p.x-pageBend.x)/pageBend.y,0.,1.));
gl_Position=projectionMatrix*viewMatrix*p;}`,
  o1 = (s = 1600) => new Mi(1, 1, Math.max(1, Math.min(48, Math.ceil(s / 32))), 1);
let O0 = 0;
const qL = () => O0;
let N0 = [];
function Tq() {
  const s = canvasRect(),
    e = vG(),
    h = viewHeight();
  ((N0 = Si("[data-bend]")),
    N0.forEach((t) => {
      var c;
      const n = t.getBoundingClientRect(),
        r =
          n.bottom > 0 &&
          n.top < h &&
          n.width > 0 &&
          ((c = t._awkBendReady) == null ? void 0 : c.call(t)) === !0 &&
          !t.querySelector(":focus-visible"),
        o = Math.min(h, n.width * UP);
      // Telefonda hızla bükülme yok: bükülen bölümün yazısı gizlenip canvas'ta çizilir, orada ise DOM zemininin altında kalır.
      let a = r && !isTouchLayout() ? e * (parseFloat(t.dataset.bend) || 0) * o : 0;
      const l = Math.abs(a) > (t._awkBent ? Mq : Sq) || (r && t._awkCopies === !0);
      (l || (a = 0), (t._awkBent = l), (t._awkBend = l ? [n.left - s.left, n.width, a] : null));
    }));
}
function Aq() {
  (N0.forEach((s) => {
    var t;
    s.classList.contains("is-bent") !== s._awkBent && s.classList.toggle("is-bent", s._awkBent);
    const e = Math.min(1, Math.abs(((t = s._awkBend) == null ? void 0 : t[2]) || 0) / Eq).toFixed(2);
    s._awkBentShadow !== e && ((s._awkBentShadow = e), s.style.setProperty("--bent", e));
  }),
    (N0 = []));
}
function Rq(s) {
  var n, i, r, o;
  const e = (i = (n = s.object.material) == null ? void 0 : n.uniforms) == null ? void 0 : i.pageBend;
  if (!e) return;
  s.bendElement === void 0 && (s.bendElement = ((r = s.element) == null ? void 0 : r.closest("[data-bend]")) || null);
  const t = (o = s.bendElement) == null ? void 0 : o._awkBend;
  t ? e.value.set(t[0], t[1], t[2]) : e.value.set(0, 0, 0);
}
let a1 = !1;
function Cq() {
  a1 = !1;
  const s = [...sa].filter((e) => e.element);
  (s.sort((e, t) => (e.element.compareDocumentPosition(t.element) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1)),
    s.forEach((e, t) => {
      e.object.renderOrder = t + 1;
    }));
}
/** Öğenin kökten çarpılmış opaklığı; bir çizim içinde her öğe bir kez okunur (Oa, zL). */
let Oa = null;
function chainOpacity(s) {
  if (!s || s === document.documentElement) return 1;
  const e = Oa == null ? void 0 : Oa.get(s);
  if (e !== void 0) return e;
  const t = chainOpacity(s.parentElement),
    n = t && t * (parseFloat(getComputedStyle(s).opacity) || 0);
  return (Oa == null || Oa.set(s, n), n);
}
function l1(s) {
  return getComputedStyle(s).visibility === "hidden" ? 0 : chainOpacity(s);
}
/** Sabit konumlu tuvalin yeri: kare başına bir kez. */
let boxAt = -1,
  box = null;
function canvasRect() {
  return ((!box || boxAt !== O0) && ((boxAt = O0), (box = ce.domElement.getBoundingClientRect())), box);
}
function c1(s, t = s.getBoundingClientRect()) {
  const e = canvasRect();
  return { x: t.left - e.left, y: t.top - e.top, w: t.width, h: t.height };
}
function zf(s) {
  const e = Ra == null ? void 0 : Ra.get(s);
  if (e) return e;
  const t = Pq(s);
  return (Ra == null || Ra.set(s, t), t);
}
let Ra = null,
  Ca = null;
function Pq(s) {
  const e = getComputedStyle(s),
    t = s.offsetParent;
  let n;
  if (t && XL(t)) n = zf(t).translate(t.clientLeft - t.scrollLeft, t.clientTop - t.scrollTop);
  else {
    const o = t ? t.getBoundingClientRect() : { left: 0, top: 0 };
    n = new DOMMatrix().translate(o.left + (t ? t.clientLeft - t.scrollLeft : 0), o.top + (t ? t.clientTop - t.scrollTop : 0));
  }
  const [i, r] = e.transformOrigin.split(" ").map(parseFloat);
  if (((n = n.translate(s.offsetLeft, s.offsetTop)), e.translate && e.translate !== "none" && !e.translate.includes("%"))) {
    const [o = 0, a = 0] = e.translate.split(" ").map(parseFloat);
    n = n.translate(o || 0, a || 0);
  }
  return (
    (n = n.translate(i, r)),
    e.transform && e.transform !== "none" && (n = n.multiply(new DOMMatrix(e.transform))),
    n.translate(-i, -r)
  );
}
function XL(s) {
  if (!s || s === document.body) return !1;
  const e = Ca == null ? void 0 : Ca.get(s);
  if (e !== void 0) return e;
  const t = getComputedStyle(s).transform !== "none" || XL(s.parentElement);
  return (Ca == null || Ca.set(s, t), t);
}
const Lq = new Mt().makeScale(1, -1, 1),
  oA = new Mt(),
  aA = new Mt();
function YL(s, e, t, n) {
  const i = e;
  (aA.set(i.m11, i.m21, i.m31, i.m41, i.m12, i.m22, i.m32, i.m42, i.m13, i.m23, i.m33, i.m43, i.m14, i.m24, i.m34, i.m44),
    oA.makeScale(t, -n, 1).setPosition(t / 2, n / 2, 0),
    s.matrix.copy(Lq).multiply(aA).multiply(oA),
    (s.matrixWorldNeedsUpdate = !0));
}
function u1(s, e) {
  (s.position.set(e.x + e.w / 2, -(e.y + e.h / 2), 0), s.scale.set(e.w, e.h, 1));
}
let ux = !1;
function $L() {
  if (!ux) {
    ((ux = !0), a1 && Cq(), O0++, Tq());
    for (const s of sa) {
      let e = !1;
      try {
        e = s.update() !== !1;
      } catch (t) {
        console.error("Page item failed:", t);
      }
      ((s.object.visible = e), e && Rq(s));
    }
    (ce.getSize(io),
      (no.right !== io.x || no.bottom !== -io.y) && ((no.right = io.x), (no.bottom = -io.y), no.updateProjectionMatrix()));
  }
}
function Iq() {
  var t;
  if (!sa.size) return;
  $L();
  const s = [];
  for (const n of sa) n.object.visible && (t = n.bendElement) != null && t._awkCopies && s.push(n);
  if (!s.length) return;
  const e = [];
  for (const n of sa) n.object.visible && !s.includes(n) && ((n.object.visible = !1), e.push(n));
  (ce.clearDepth(),
    ce.render(Gu, no),
    e.forEach((n) => {
      n.object.visible = !0;
    }),
    s.forEach((n) => {
      n.object.visible = !1;
    }));
}
/** Sayfa nesneleri kaydırma olmadan da kayıyorsa (geçiş, açılan panel) DOM'la aynı hızda çizilsinler. */
function notePageMotion(s) {
  let e = 0;
  for (const { object: t, bendElement: r } of sa) {
    if (!t.visible) continue;
    r?._awkBend?.[2] && (pace.moved = performance.now());
    const n = t.matrix.elements;
    e += t.matrixAutoUpdate ? t.position.x + t.position.y * 2 + t.scale.y * 3 : n[12] + n[13] * 2 + n[5] * 3;
  }
  for (const [, t] of s) e += t.x + t.y * 2 + t.h * 3;
  (Math.abs(e - pace.sig) > 0.05 && (pace.moved = performance.now()), (pace.sig = e));
}
function Rm() {
  pace.linked = !!(Je && Je.visible);
  if (!sa.size && !F0.size) return;
  ($L(), (ux = !1));
  let s = !1;
  for (const n of sa)
    if (n.object.visible) {
      s = !0;
      break;
    }
  const e = [];
  for (const n of F0) {
    let i = null;
    try {
      i = n.area();
    } catch (r) {
      console.error("Page view failed:", r);
    }
    i && i.w > 0 && i.h > 0 && e.push([n, i]);
  }
  (s || e.length) && (pace.linked = !0);
  (Aq(), isLowPower && notePageMotion(e)); // sınıf yazmaları bu karenin bütün okumalarından sonra
  if (!s && !e.length) return;
  const t = ce.autoClear;
  ((ce.autoClear = !1), ce.setRenderTarget(null), s && (ce.clearDepth(), ce.render(Gu, no)));
  for (const [n, i] of e) {
    const r = io.y - i.y - i.h;
    (ce.setViewport(i.x, r, i.w, i.h), ce.setScissor(i.x, r, i.w, i.h), ce.setScissorTest(!0), ce.clearDepth());
    const o = ce.getPixelRatio();
    try {
      n.draw(ce, { x: Math.round(i.x * o), y: Math.round(r * o) });
    } catch (a) {
      console.error("Page view failed:", a);
    }
    ce.setScissorTest(!1);
  }
  (e.length && (ce.setViewport(0, 0, io.x, io.y), ce.setScissor(0, 0, io.x, io.y)), (ce.autoClear = t));
}
const kq = `precision highp float;
uniform sampler2D map;
uniform vec2 step; // one tap, in UV (a third of the blur's standard deviation)
varying vec2 vUv;
void main(){
  vec4 c=vec4(0.);
  float w=0.;
  for(int i=-6;i<=6;i++){
    float f=float(i)/3.;
    float k=exp(-.5*f*f);
    c+=texture2D(map,vUv+step*float(i))*k;
    w+=k;
  }
  gl_FragColor=c/w;
}`;
function lA() {
  if (!((Lr != null && Lr.visible) || (Fs != null && Fs.visible)) || ja <= 0) return;
  const s = (1 - ja) * CL * ce.getPixelRatio();
  if ((Lt.layers.set(rf), ja >= 0.999 || (isLowPower && s < 0.5))) {
    (ce.render(tn, Lt), Lt.layers.set(0));
    return;
  }
  const { a: e, b: t, blur: n, lay: i, quad: r, quadScene: o, size: a, clear: l } = KL();
  ce.getDrawingBufferSize(a);
  const h = Math.round(a.x * BLUR_SCALE),
    d = Math.round(a.y * BLUR_SCALE);
  (e.width !== h || e.height !== d) && (e.setSize(h, d), t.setSize(h, d));
  const c = ce.getClearAlpha();
  (ce.getClearColor(l),
    ce.setClearColor(0, 0),
    ce.setRenderTarget(e),
    ce.clear(),
    renderOrbAt(BLUR_SCALE),
    Lt.layers.set(0),
    (r.material = n),
    (n.uniforms.map.value = e.texture),
    n.uniforms.step.value.set(s / 3 / a.x, 0),
    ce.setRenderTarget(t),
    ce.clear(),
    ce.render(o, Ri),
    (n.uniforms.map.value = t.texture),
    n.uniforms.step.value.set(0, s / 3 / a.y),
    ce.setRenderTarget(e),
    ce.clear(),
    ce.render(o, Ri),
    ce.setRenderTarget(null),
    ce.setClearColor(l, c),
    (r.material = i),
    (i.uniforms.map.value = e.texture),
    (i.uniforms.fade.value = ja),
    ce.render(o, Ri));
}
function KL() {
  if (Tm) return Tm;
  const s = () => new zn(1, 1, { type: An }),
    e = new un({
      uniforms: { map: { value: null }, step: { value: new be() } },
      vertexShader: tl,
      fragmentShader: kq,
      depthTest: !1,
      depthWrite: !1,
    }),
    t = new un({
      uniforms: { map: { value: null }, fade: { value: 1 } },
      vertexShader: tl,
      fragmentShader:
        "precision highp float;uniform sampler2D map;uniform float fade;varying vec2 vUv;void main(){gl_FragColor=texture2D(map,vUv)*fade;}",
      transparent: !0,
      depthTest: !1,
      depthWrite: !1,
      blending: pl,
      blendSrc: Es,
      blendDst: rs,
      blendSrcAlpha: Es,
      blendDstAlpha: rs,
    }),
    n = new Ct(new Mi(2, 2), e),
    i = new ss();
  return (i.add(n), (Tm = { a: s(), b: s(), blur: e, lay: t, quad: n, quadScene: i, size: new be(), clear: new We() }), Tm);
}
function jL() {
  if (!Dt || !ce) return;
  if (dl) {
    const e = isLowPower ? Math.min(GW, ce.getPixelRatio() / Nt.active.performance.pixelRatio) : Math.min(ce.getPixelRatio(), GW),
      t = Math.max(1, Math.round(zs.width * e)),
      n = Math.max(1, Math.round(zs.height * e));
    (dl.setSize(t, n), Dt.setSize(t, n));
    return;
  }
  const s = ce.getDrawingBufferSize(new be());
  Dt.setSize(s.x, s.y);
}
let ld = null;
function JL() {
  if (!Lt) return;
  ld ||
    ((ld = document.createElement("div")),
    (ld.style.cssText = "position:fixed;top:0;left:0;width:0;height:100svh;visibility:hidden;pointer-events:none"),
    hv2Root().appendChild(ld));
  const s = zs.width,
    e = zs.height,
    t = Math.max(0, (e - ld.offsetHeight) / 2);
  t > 0.5 ? Lt.setViewOffset(s, e, 0, t, s, e) : Lt.clearViewOffset();
}
/** Tuval kabıyla aynı ölçüde mi? Aynı ölçüde setSize bile tamponu siler. */
function sameSize() {
  const s = ce.getSize(new be());
  return s.x === zs.width && s.y === zs.height;
}
let resizeTimer = 0,
  resizeWidth = window.innerWidth;
/**
 * iOS adres çubuğu açılıp kapanınca yalnız innerHeight değişir, 100vh'lik tuval değişmez: yapılacak iş yok. Yön değişimi
 * hemen uygulanır; telefonda yalnız yükseklik değiştiyse tampon ayırmak kaydırmanın bitmesini bekler.
 */
function Dq() {
  if (!isLowPower || !ce) return applyResize();
  clearTimeout(resizeTimer);
  const s = window.innerWidth !== resizeWidth,
    e = () => {
      scrolledWithin(250) ? (resizeTimer = setTimeout(e, 150)) : sameSize() || applyResize();
    };
  resizeWidth = window.innerWidth;
  if (s) applyResize();
  else if (sameSize()) return;
  resizeTimer = setTimeout(e, s ? 300 : 150);
}
function applyResize() {
  // Sahne hiç kurulmadıysa (WebGL yok ya da yazılım render) ölçülecek tuval de yok.
  if (!ce) return Mn.resize();
  try {
    (Mn.resize(),
      sameSize() || ce.setSize(zs.width, zs.height),
      (box = null),
      (Lt.aspect = zs.aspectRatio),
      Lt.updateProjectionMatrix(),
      JL(),
      Jo && Jo.setSize(zs.width, zs.height),
      jL(),
      wt.refresh(),
      zL());
  } catch (s) {
    console.error("Error in window resize:", s);
  }
}
/** Sayfanın ve footer'ın yüksekliği. Telefonda her scroll olayında ölçmek layout'u zorlar; yarım saniyede bir yeter. */
const pageSize = { at: -1e9, height: 0, footer: 0 };
function readPageSize(s) {
  const e = performance.now();
  if (!s && e - pageSize.at < 500) return pageSize;
  pageSize.at = e;
  pageSize.height = document.documentElement.scrollHeight;
  pageSize.footer = document.querySelector(".footer__content")?.offsetHeight || 0;
  return pageSize;
}
/** `from`: Lenis olayıyla gelince Lenis'in kendisi. Elle çağıranlar sayfayı az önce kaydırmış olabilir, konum tazeden okunur. */
function Ac(from) {
  var s, e;
  // Sahne kurulmadıysa (WebGL yok ya da yazılım render) burada iş yok: `ce` olmadan `ce.domElement` okunur,
  // kaydırmanın her adımında konsola hata düşerdi.
  if (!ce) return;
  try {
    const live = !(isLowPower && from === Mn),
      page = readPageSize(live),
      t = live ? window.scrollY : Mn.animatedScroll,
      n = viewHeight(),
      i = page.height,
      r = i > n ? t / (i - n) : 0,
      a = (Si('[data-barba="container"]').at(-1) || document).querySelector("[data-orb]"),
      l = isTouchLayout() ? TOUCH_ORB_RANGE : parseFloat(a == null ? void 0 : a.dataset.orbRange) || 1.5,
      c = a ? l * (isTouchLayout() ? steadyHeight() : n) : 0,
      u = c > 0 ? t / c : 0;
    if (
      (a && FP(a, Eb(l).breakFrom * c),
      (nr = Math.min(Math.max(u, 0), 1)),
      (Aa = Tt.lerp(Nt.active.effects.rotationInfluence, 0.05, nr)),
      Dt)
    ) {
      const A = a ? Tt.smoothstep(nr, 0, 1) : 0;
      Dt.setZoom(1 + IW * A);
    }
    let h = Tt.lerp((parseFloat(a == null ? void 0 : a.dataset.orbStart) || FL) * (viewWidth() < 768 ? 0.45 : 1), 6, nr);
    Je && (Je.position.z = h);
    let d = Nt.active.enableBrightness
        ? Tt.lerp(Nt.active.effects.brightnessRange[0], Nt.active.effects.brightnessRange[1], Math.sqrt(nr))
        : 1,
      f = Nt.active.enableBlur ? Tt.lerp(Nt.active.effects.blurRange[0], Nt.active.effects.blurRange[1], nr) : 0;
    C0.value = d;
    const p = a ? nr : Math.min(1, Math.max(0, t / (1.5 * n)));
    Dt && Dt.setScrollLight(1 - Tt.smoothstep(t / n, 0.05, 0.8), 1 - Tt.smoothstep(p, HT, GT));
    const m = i - (t + n);
    ((ug = 1 - Tt.smoothstep(m / n, 0, 1.2)), (ce.domElement.style.filter = Nt.active.enableBlur ? `blur(${f}px)` : ""));
    let g = m,
      _ = page.footer;
    ((_ *= 2), (_ = Math.min(_, Math.max(0, i - n))));
    let x = 0;
    if ((_ > 0 && g <= _ && (x = 1 - g / _), (k0 = x), !zv)) {
      const A = Eb(l),
        R = a ? Tt.smoothstep(u, A.breakFrom, A.breakTo) : 1,
        L = Tt.smoothstep(x, 0.15, 0.9),
        I = Tt.lerp(Qi.defaultVolume, JW, R),
        O = Qi.menuMuffle,
        k = Tt.lerp(I, ZW, L) * (1 - QW * O);
      Qi.audio && !Qi.isFadingOut && !Qi.isFadingIn && (Qi.audio.volume = k);
      const G = a ? Math.sin(Math.PI * R) * (1 - L) * (1 - O) : 0;
      Qi.setTone(Math.max(1 - R, L) * (1 - O), G);
    }
    const b = Bv / eq,
      S = -0.22 * (2 * Math.tan((Lt.fov * Math.PI) / 180 / 2) * Lt.position.z) * b,
      // Dar ekranda küre başlığın üstünde durur (data-orb-lift, ekran yüksekliğinin oranı); kaydırınca ortaya iner.
      lift = viewWidth() < 768 && a ? parseFloat(a.dataset.orbLift) || 0 : 0,
      T = Tt.lerp(lift * 2 * Math.tan((Lt.fov * Math.PI) / 360) * (Lt.position.z - h) * (1 - Tt.smoothstep(nr, 0, 0.3)), S, x),
      E = Lt.position.z - (Lt.position.z - 5) * b,
      w = Tt.lerp(h, E, x);
    if ((Zw(r, k0), Je)) {
      if (x > 0) {
        let X = Nt.active.enableBrightness ? Tt.lerp(d, 1, x * 2) : 1,
          U = Nt.active.enableBlur ? Tt.lerp(f, 0.01, x) : 0;
        ((C0.value = X), (ce.domElement.style.filter = Nt.active.enableBlur ? `blur(${U}px)` : ""));
      }
      const A = a ? 1 - Tt.smoothstep(u, XW, YW) : 0,
        R = Tt.smoothstep(x, 0.25, 0.75),
        L = !!(a && Dt) && R <= 0 && !hv2Root().classList.contains("reduce-motion"),
        I = (X, U) => (L ? Math.min(1, Math.max(0, (u - X) / (U - X))) : 0),
        O = Eb(l);
      ((I0 = L ? Math.min(1, Math.max(0, ((u - BW) * l) / zW)) : 0), (kL = L && I0 >= 1 && u < Math.max(O.breakTo, O.aboutTo)));
      const k = I(O.breakFrom, O.breakTo);
      lg = Dt ? Dt.scrubWave(I(O.waveFrom, O.waveTo), { x: viewWidth() / 2, y: viewHeight() / 2 }) : 0;
      const G = Math.hypot(viewWidth() / 2, viewHeight() / 2) + 320;
      ag = k <= 0 ? 0 : k >= 1 ? 1 / 0 : k * G;
      const j = I(O.aboutFrom, O.aboutTo);
      ((s1 = 1 - Tt.smoothstep(j, UW, 1)), jW(L, j, j <= 0 ? 0 : j * G, a ? O.aboutTo * c : 0, O.aboutFrom * c));
      const W = L ? (k < 1 ? 1 : 0) : A;
      ((ja = Math.max(a ? 1 - LW() : 0, R)),
        (kr.strength = ja > 0 ? 1 : 0),
        (s = Rt == null ? void 0 : Rt.uniforms) != null && s.u_hoverFade && (Rt.uniforms.u_hoverFade.value = ja));
      const ee = Math.max(W, R) * hg.value;
      if (((e = Rt == null ? void 0 : Rt.uniforms) != null && e.u_alpha && (Rt.uniforms.u_alpha.value = ee), an)) {
        const X = Tt.smoothstep(nr, HT, GT);
        an.userData.appear = a ? Math.max(X * A, R) : R;
      }
      if (Pj) {
        // Görüntü yalnız kapakta: footer'daki küre anasayfadakiyle aynı kalır.
        const X = Rt.uniforms.u_project.value && a && a.dataset.orbProject ? 1 - Tt.smoothstep(x, 0, 0.1) : 0;
        ((Rt.uniforms.u_projectMix.value = X), (Rt.uniforms.u_projectLight.value = 1 - 0.86 * Tt.smoothstep(nr, 0.12, 0.34)), (Pj.visible = X > 0.003));
      }
      ((Je.visible = ee > 0.003), (of.y = T), (of.z = w), ZL());
    }
  } catch (t) {
    console.error("Error in scroll handling:", t);
  }
}
function Fq(s) {
  const e = Math.min(0.1, Math.max(0, (s - KT) / 1e3));
  if (((KT = s), !Je)) return;
  Uq(e);
  const t = AW();
  if (k0 < 0.999) {
    if (ad) {
      const i = Si('[data-barba="container"]').at(-1);
      !(i && parseFloat(getComputedStyle(i).opacity) < 1) && !vA() && !je.isTweening(Je.scale) && Je.scale.setScalar(1);
    }
    ((Rr = 0), (ad = !1));
    return;
  }
  (Rr || t) && ((Rr += (t - Rr) * (1 - Math.exp(-e * (t >= 1 ? 4 : 6)))), Rr < 5e-4 && !t && (Rr = 0));
  const n = Rr > 0;
  ((n || ad) && ZL(), ad && !n && !vA() && !je.isTweening(Je.scale) && Je.scale.setScalar(1), (ad = n));
}
let qr = 0;
const Oq = 0.85,
  cA = -0.05,
  Nq = 2.5;
function uA(s) {
  return (cA + (Oq - cA) * Math.sqrt(Math.max(0, 1 - s)) + 0.05) / 1.55;
}
function Uq(s) {
  const e = RW();
  if (nr >= 0.001) {
    qr = 0;
    return;
  }
  if (qr || e) {
    const t = (e - qr) * (1 - Math.exp(-s * 6));
    ((qr = e >= 1 ? Math.min(1, qr + Math.max(t, s * Nq)) : qr + t), qr < 5e-4 && !e && (qr = 0));
  }
}
const Bq = 0.35;
function ZL() {
  if (!Je) return;
  const s = Rr * Rr * (3 - 2 * Rr),
    e = 2 * Math.tan((Lt.fov * Math.PI) / 180 / 2) * (Lt.position.z - of.z);
  ((Je.position.y = of.y - e * Bq * s),
    (Je.position.z = of.z),
    Rr > 0 && !je.isTweening(Je.scale) && Je.scale.setScalar(Math.max(1e-4, 1 - s)));
}
function mr() {
  return ce;
}
function Ic() {
  return Dt && ce ? { uniforms: Dt.uniforms.background, canvas: ce.domElement } : null;
}
const Pb = new B();
let hA = -1,
  h1 = window.innerWidth,
  d1 = window.innerHeight;
window.addEventListener(
  "resize",
  () => {
    ((h1 = window.innerWidth), (d1 = window.innerHeight));
  },
  { passive: !0 },
);
function f1() {
  if (hA === O0) return Pb;
  hA = O0;
  const s = Dt == null ? void 0 : Dt.uniforms;
  if (!s) return Pb.set(0, 0, 0);
  const e = s.post.pointer.value;
  return Pb.set(e.x * h1, e.y * d1, s.background.cursorOn.value);
}
function zq() {
  return tn;
}
function Hq() {
  return Lt;
}
function Au() {
  return Je;
}
const cd = new B(),
  Cm = new be();
function QL() {
  (Je.updateMatrixWorld(), Je.getWorldPosition(cd));
  const s = Bv * Je.scale.x,
    e = cd.distanceTo(Lt.position);
  if (e <= s) return null;
  ce.getSize(Cm);
  const n = ((s / Math.sqrt(e * e - s * s) / Math.tan(Tt.degToRad(Lt.fov / 2))) * Cm.y) / 2;
  return (cd.project(Lt), { x: ((cd.x + 1) / 2) * Cm.x, y: ((1 - cd.y) / 2) * Cm.y, r: n });
}
function Gq(s) {
  var l, c;
  if (
    s < VT ||
    ((VT = s + (Mb[0] + Math.random() * (Mb[1] - Mb[0])) * 1e3),
    !Je || !Lt || ja <= 0 || hv2Root().classList.contains("reduce-motion")) ||
    !Je.visible ||
    Je.scale.x < 0.5 ||
    (((c = (l = Rt == null ? void 0 : Rt.uniforms) == null ? void 0 : l.u_alpha) == null ? void 0 : c.value) ?? 1) < 0.05
  )
    return;
  const e = QL();
  if (!e) return;
  const t = 0.6 + 0.4 * Math.random();
  if (Math.random() < OW && s - WT > NW * 1e3) {
    ((WT = s), kr.ring({ x: e.x, y: e.y }, e.r * 1.05, FW, t));
    return;
  }
  const n = Math.random() * Math.PI * 2,
    i = { x: Math.cos(n), y: Math.sin(n) },
    r = (Math.random() * 2 - 1) * e.r * 0.55,
    o = Math.sqrt(Math.max(e.r * e.r - r * r, 0)) * 1.05,
    a = { x: e.x - i.y * r, y: e.y + i.x * r };
  kr.sweep({ x: a.x - i.x * o, y: a.y - i.y * o }, { x: a.x + i.x * o, y: a.y + i.y * o }, DW, t);
}
let Zi = null;
function eI(s) {
  var t, n;
  if (!Je) return;
  if (
    (je.killTweensOf(Je.scale),
    !(
      Je.visible &&
      Je.scale.x > 0.001 &&
      (((n = (t = Rt == null ? void 0 : Rt.uniforms) == null ? void 0 : t.u_alpha) == null ? void 0 : n.value) ?? 1) > 0.01
    ) || hv2Root().classList.contains("reduce-motion"))
  ) {
    ((Zi = null), Je.scale.setScalar(0));
    return;
  }
  Zi = { from: performance.now(), ms: s * 1e3 };
}
function dA() {
  Zi && ((Zi = null), Je && Je.scale.setScalar(0));
}
function Vq() {
  var r, o, a;
  if (!Je || !ce) return;
  const s = performance.now();
  (Zi && s - Zi.from >= Zi.ms && ((Zi = null), Je.scale.setScalar(0)), Je.scale.x < 0.001 ? (Rd = null) : (Rd ?? (Rd = s)));
  let e = Zi
      ? 1 - (s - Zi.from) / Zi.ms
      : hv2Root().classList.contains("reduce-motion")
        ? 1
        : Rd === null
          ? 0
          : Math.min(1, (s - Rd) / (IL * 1e3)),
    t = e >= 1 ? 1e3 : Zi ? uA(1 - e) : SP(e);
  qr > 0 && e > 0 && ((t = Math.min(t, uA(qr))), (e = Math.min(e, 0.999)));
  const n = ag > 0 && e > 0;
  (n && (e = Math.min(e, 0.999)), (Sr.uReveal.value = t), ce.getSize(Gr.canvas), kr.resize(Gr.canvas.x, Gr.canvas.y));
  const i =
    e > 0 &&
    Je.scale.x >= 0.001 &&
    (((o = (r = Rt == null ? void 0 : Rt.uniforms) == null ? void 0 : r.u_alpha) == null ? void 0 : o.value) ?? 1) > 0.01;
  if (
    (kr.draw(s, hv2Root().classList.contains("reduce-motion") || !i),
    Fs && (Fs.visible = i && (e < 1 || kr.active(s))),
    Fs && Fs.layers.set(n ? 0 : rf),
    Lr && (Lr.visible = i && !Zi && (e < 1 || kr.active(s))),
    i && e >= 1 && Gq(s),
    e > 0 && e < 1)
  ) {
    Je.updateMatrixWorld();
    const l = ((a = Je.geometry.boundingSphere) == null ? void 0 : a.radius) ?? Bv;
    xP(Sr, { camera: Lt, model: Je, size: Gr.size.setScalar(l * 2), width: Gr.canvas.x, height: Gr.canvas.y, dpr: ce.getPixelRatio() });
  }
  if (
    ((Sr.uFlip.value = n ? 1 : 0),
    Sr.uCursor.value.copy(f1()),
    Sr.uWave.value.set(Gr.canvas.x / 2, Gr.canvas.y / 2, n && lg > 0 && Number.isFinite(lg) ? lg : -1),
    n)
  ) {
    (Sr.uCentre.value.set(Gr.canvas.x / 2, Gr.canvas.y / 2), Sr.uHalf.value.set(Tb, Tb));
    const l = Number.isFinite(ag) ? 1.46 - (0.58 * ag) / Tb : -1e3;
    Sr.uReveal.value = Math.min(Sr.uReveal.value, (l + 0.05) / 1.55);
  }
}
function Wq() {
  return Mu;
}
function qq() {
  Dt == null || Dt.restartReveal();
}
function fA(s = 1) {
  Dt == null || Dt.stir(s);
}
const Xq = 1,
  Yq = 300,
  $q = 0.55;
function Kq() {
  var i, r;
  if (
    !Je ||
    !Lt ||
    !ce ||
    !Je.visible ||
    (((r = (i = Rt == null ? void 0 : Rt.uniforms) == null ? void 0 : i.u_alpha) == null ? void 0 : r.value) ?? 1) < 0.05 ||
    hv2Root().classList.contains("reduce-motion")
  )
    return 0;
  const s = QL(),
    e = canvasRect(),
    t = s ? { x: e.left + s.x, y: e.top + s.y } : { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  document.dispatchEvent(
    new CustomEvent("awk:background-wave", { detail: { x: t.x / window.innerWidth, y: t.y / window.innerHeight, reverse: !0, orb: !0 } }),
  );
  const n = Math.hypot(Math.max(t.x, window.innerWidth - t.x), Math.max(t.y, window.innerHeight - t.y));
  return Math.max(0, Math.max(0, n - Yq) / bc - $q);
}
function tI(s) {
  document.dispatchEvent(new CustomEvent("awk:background-wave-hold", { detail: { seconds: s + 0.2 } }));
}
const jq = 0.6;
let Zo = null;
function p1(s, e = 0) {
  Je &&
    (m1(),
    (Zi = null),
    Je.scale.setScalar(0),
    tI(e),
    (Zo = je.delayedCall(e, () => {
      Zo = je
        .timeline({
          delay: Kq(),
          onComplete: () => {
            Zo = null;
          },
        })
        .to(Je.scale, { x: 1, y: 1, z: 1, duration: s, ease: kn }, 0)
        .call(sI, null, jq);
    })));
}
const nI = Math.PI * 2 * 1.05,
  pA = (266 * Math.PI) / 180,
  Pm = { x: -1299, y: 678 },
  mA = (() => {
    const s = Math.hypot(Pm.x, Pm.y);
    return { y: Pm.x / s, x: Pm.y / s };
  })(),
  Jq = -Math.log(1 - sg.easingFactor) * 60;
let Cs = null,
  gA = 0;
function iI() {
  const e = (Si('[data-barba="container"]').at(-1) || document).querySelector("[data-orb]");
  return !!e && e.getBoundingClientRect().bottom > window.innerHeight / 2;
}
function sI() {
  iI() && (Cs = { speed: pA / 2, from: performance.now(), held: nI / pA, eased: 0, turned: 0 });
}
const Zq = 12,
  Qq = 0.25;
function eX(s, e) {
  const t = Math.min(1, s / Qq);
  return Zq * t * t * (3 - 2 * t) * e;
}
const Lm = [6, 12],
  tX = 2;
let ud = 0;
function nX(s) {
  if ((ud || (ud = s + Lm[1] * 1e3), s < ud)) return;
  const e = Qi.audio,
    t = (e && !e.paused) || Qi.microphoneActive,
    n =
      (Je == null ? void 0 : Je.visible) &&
      Je.scale.x > 0.95 &&
      !Cs &&
      !Zo &&
      !document.hidden &&
      !hv2Root().classList.contains("reduce-motion") &&
      iI();
  if (t || !n) {
    ud = s + tX * 1e3;
    return;
  }
  (sI(), (ud = s + (Lm[0] + Math.random() * (Lm[1] - Lm[0])) * 1e3));
}
function iX(s) {
  var o, a, l;
  nX(s);
  const e = Math.min(0.1, Math.max(0, (s - gA) / 1e3));
  if (((gA = s), !Cs || !Je)) {
    (a = (o = Rt == null ? void 0 : Rt.uniforms) == null ? void 0 : o.u_beat) != null && a.value && (Rt.uniforms.u_beat.value = 0);
    return;
  }
  const t = (s - Cs.from) / 1e3 < Cs.held,
    n = t ? Cs.speed : 0;
  Cs.eased += (n - Cs.eased) * (1 - Math.exp(-Jq * e));
  const i = n + Cs.eased;
  if (!t && i < 0.01) {
    Cs = null;
    return;
  }
  Cs.turned += i * e;
  const r = Math.max(0, 1 - Cs.turned / nI);
  ((l = Rt == null ? void 0 : Rt.uniforms) != null && l.u_beat && (Rt.uniforms.u_beat.value = eX((s - Cs.from) / 1e3, r)),
    (Je.rotation.y += i * e * mA.y),
    (Je.rotation.x += i * e * mA.x));
}
function m1() {
  (Zo == null || Zo.kill(), (Zo = null));
}
const hg = { value: 1 };
function sX(s) {
  Je &&
    (m1(),
    (Zi = null),
    je.killTweensOf(Je.scale),
    je.killTweensOf(hg),
    Je.scale.setScalar(1),
    (Rd = performance.now() - IL * 1e3 - 1),
    (hg.value = 0),
    Ac(),
    je.to(hg, { value: 1, duration: s, ease: kn, onUpdate: Ac }));
}
const vA = () => !!Zo;
let hd = null;
function rX() {
  const s = Qi.analyser,
    e = Qi.audio;
  if (!s) return null;
  const n = e && !e.paused && !e.muted ? Math.min(1, Math.sqrt(e.volume / Math.max(Qi.defaultVolume || 0.1, 0.001))) : 0,
    i = Qi.microphoneActive ? 1 : 0,
    r = Math.max(n, i);
  if (!r) return null;
  ((!hd || hd.length !== s.frequencyBinCount) && (hd = new Uint8Array(s.frequencyBinCount)), s.getByteFrequencyData(hd));
  const o = (a, l) => {
    let c = 0;
    for (let u = a; u < l; u++) c += hd[u];
    return c / ((l - a) * 255);
  };
  return { level: o(0, 24), bass: o(0, 3), high: o(6, 20), gain: r };
}
const So = new B(),
  _A = new B(),
  bA = new B();
function oX() {
  var e, t;
  if (
    !Je ||
    !Lt ||
    !Je.visible ||
    Je.scale.x < 0.05 ||
    (((t = (e = Rt == null ? void 0 : Rt.uniforms) == null ? void 0 : e.u_alpha) == null ? void 0 : t.value) ?? 1) < 0.2
  )
    return null;
  (Je.getWorldPosition(So), Je.geometry.boundingSphere || Je.geometry.computeBoundingSphere());
  const s = Je.geometry.boundingSphere.radius * Je.scale.x;
  return (
    bA.set(0, 1, 0).applyQuaternion(Lt.quaternion),
    _A.copy(So).addScaledVector(bA, s).project(Lt),
    So.project(Lt),
    So.z > 1 || Math.abs(So.x) > 3 || Math.abs(So.y) > 3 ? null : { x: So.x * Lt.aspect, y: So.y, radius: Math.abs(_A.y - So.y) }
  );
}
function aX() {
  Dt == null || Dt.holdScroll();
}
function yA() {
  Dt == null || Dt.releaseScroll();
}
function rI() {
  Dt == null || Dt.rebaseScroll();
}
function lX() {
  ((nr = 0), (Aa = Nt ? Nt.active.effects.rotationInfluence : 1), Je && Je.position.set(0, 0, 0));
}
let zv = !1;
function Ru() {
  zv = !0;
}
function Cu() {
  zv = !1;
}
function cX() {
  return zv;
}
Mn.on("scroll", Ac);


export {
  BT as onPointerMove,
  zT as onPointerRelease,
  kW as setSceneConfig,
  OL as ORB_TOOLTIP_OFF,
  zs as viewport,
  getDeviceTilt,
  lq as initSceneLoading,
  cq as initScene,
  VL as precompile,
  WL as onFrame,
  ap as addPageObject,
  r1 as PAGE_BEND_VERTEX,
  o1 as pageBendGeometry,
  qL as getFrameId,
  l1 as opacityOf,
  chainOpacity,
  canvasRect,
  c1 as rectInCanvas,
  zf as matrixOf,
  YL as applyDomMatrix,
  u1 as placeAtRect,
  Dq as onResize,
  Ac as onScroll,
  mr as getRenderer,
  Ic as getBackground,
  f1 as getCursorUniform,
  zq as getScene,
  Hq as getCamera,
  Au as getOrb,
  eI as shrinkOrb,
  dA as finishOrbShrink,
  Wq as getEnvironment,
  qq as restartBackgroundReveal,
  fA as stirBackground,
  Xq as ORB_ARRIVE_DELAY,
  tI as holdBackgroundWave,
  p1 as growOrb,
  m1 as cancelOrbGrow,
  sX as fadeOrbIn,
  aX as holdBackgroundScroll,
  yA as releaseBackgroundScroll,
  rI as rebaseBackgroundScroll,
  lX as resetOrb,
  Ru as holdScrollVolume,
  Cu as releaseScrollVolume,
  cX as isScrollVolumeHeld,
};
