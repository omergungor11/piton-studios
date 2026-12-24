// @ts-nocheck
/**
 * visuals/productVisuals — canvas[data-visual]: showcase (product screens), signals, manuscript, light; triangle cover shader
 * Unit: visuals · Port of reference/assets/script.pretty.js L45886–47146.
 *
 * Each `canvas[data-visual]` is a small live illustration: drawn offscreen (a 2D canvas)
 * and shown through a "screen" that builds up in triangles (product/screen.ts). It starts lazily when it comes into
 * view (or is warmed in idle time), pauses off screen, and is released on page leave.
 * Contract on the element: `data-ready`, `_awkWarm`, `_awkReveal(target)`, `_awkWake`, `_awkMotionChange`, `_awkRelease`.
 */
/* eslint-disable */
import { isTouchLayout } from "@/components/home-v2/runtime/core/config";
import { frameScrollY, isLowPower } from "@/components/home-v2/runtime/core/frame";
import { hv2Root } from "@/components/home-v2/runtime/core/root";
import { getRenderer, opacityOf } from "@/components/home-v2/runtime/gl/scene";
import { isReducedMotion } from "@/components/home-v2/runtime/sections/reveal";
import { CANVAS_VISUALS, createCanvasVisual } from "./product/canvas-visuals";
import { createShowcaseVisual } from "./product/showcase";
import { createCanvasScreen, createPageScreen } from "./product/screen";

/** bundle `tV`, `nV`, `iV`: seconds of the free reveal; the scrubbed reveal's rate and its speed limit */
const REVEAL_SECONDS = 2.2,
  REVEAL_RATE = 3,
  REVEAL_MAX_SECONDS = 1.4;
/** Telefonda çizim + texture yükleme aralığı (ms): ~30 fps. */
const LOW_POWER_STEP = 30;

/** bundle `iL` (L46940) */
function initVisual(s) {
  const e = s.dataset.visual;
  s.dataset.ready = "true";
  const t = s.closest(".product-panel") || s.parentElement,
    n = s.dataset.layout === "banner";
  let i = null,
    r = s;
  const o = () => {
    try {
      // Telefonda görsel kendi tuvalinde durur: sabit canvas'ta çizilince kaydırırken kartın gerisinde kalıyor.
      i = isTouchLayout() ? createCanvasScreen(s) : createPageScreen(s) || createCanvasScreen(s);
    } catch {
      i = null;
    }
    i && ((r = document.createElement("canvas")), (r.dataset.layout = s.dataset.layout || ""), h && d && i.resize(h, d));
  };
  let a = null;
  const l = (ee) => {
    // Piton: "showcase" (product screens, product/showcase.ts) replaces the concept's "head" model visual.
    if (ee === "showcase") return createShowcaseVisual(r, s);
    const X = CANVAS_VISUALS[ee];
    return X ? createCanvasVisual(r, X, s) : null;
  };
  if (e !== "showcase" && !CANVAS_VISUALS[e]) return;
  s._awkWarm = () => c();
  const c = () => (a || (i || o(), (a = l(e) || a), a && h && d && a.resize(h, d)), a);
  let u = null, // the pointer over the panel, in the visual's px
    h = 0,
    d = 0,
    f = 0, // intersection ratio
    p = !1, // running
    m = 0, // rAF id
    g = performance.now(),
    v = Math.random() * 10, // the visual's clock
    _ = isReducedMotion() ? 1 : 0, // reveal
    x = !1, // the reveal is scrubbed (by the products stack)
    b = 0, // its target
    shown = 0; // son çizim anı
  const S = () => (x ? _ : 1 - Math.pow(1 - _, 2));
  s._awkReveal = (ee) => {
    ((x = !0), (b = isReducedMotion() ? 1 : ee), isReducedMotion() && (_ = 1));
  };
  const T = () => f >= 0.25 || (x && f > 0),
    E = (ee) => {
      if (!a || !h || !d) return;
      const changed = a.render(v, u, h, d, ee || 1) !== false;
      i && i.draw(a.output || r, S(), changed);
    },
    w = () => {
      ((h = s.clientWidth),
        (d = s.clientHeight),
        !(!h || !d) && ((shown = 0), i == null || i.resize(h, d), a && (a.resize(h, d), (p || (f >= 0.25 && isReducedMotion())) && E(0))));
    };
  function A(ee) {
    var U;
    if (((m = 0), !p)) return;
    if (!s.isConnected) {
      ((U = a == null ? void 0 : a.dispose) == null || U.call(a), (p = !1));
      return;
    }
    if (isReducedMotion()) {
      (I(), (_ = 1), E(1));
      return;
    }
    const X = Math.min(0.05, Math.max(0, (ee - g) / 1e3));
    if (((g = ee), parseFloat(t.style.getPropertyValue("--cover")) >= 0.99)) {
      m = requestAnimationFrame(A);
      return;
    }
    if (((v += X), x)) {
      // hedefe varıldıysa stil okumaya gerek yok
      if (_ !== b && !hv2Root().classList.contains("loading") && a.ready !== !1 && opacityOf(s) > 0.5) {
        const oe = (b - _) * (1 - Math.exp(-X * REVEAL_RATE)),
          ve = X / REVEAL_MAX_SECONDS;
        _ += Math.max(-ve, Math.min(ve, oe));
      }
      Math.abs(b - _) < 0.001 && (_ = b);
    } else _ < 1 && !hv2Root().classList.contains("loading") && (_ = Math.min(1, _ + X / REVEAL_SECONDS));
    if (!isLowPower) E(X);
    else if (ee - shown >= LOW_POWER_STEP) {
      const dt = Math.min(0.05, (ee - shown) / 1e3);
      ((shown = ee), E(dt));
    } else a && h && d && i && i.draw(a.output || r, S(), !1); // açılış her karede akar, yükleme yok
    m = requestAnimationFrame(A);
  }
  const R = () => !t.closest(".product-stage") || t.classList.contains("is-screen"),
    L = () => {
      if (R() && c()) {
        if (isReducedMotion()) {
          (I(), (_ = 1), E(1));
          return;
        }
        p || ((p = !0), (shown = 0), (g = performance.now()), (m = requestAnimationFrame(A)));
      }
    },
    I = () => {
      ((p = !1), m && cancelAnimationFrame(m), (m = 0));
    };
  ((s._awkWake = () => {
    if (!R()) {
      I();
      return;
    }
    (f > 0 && !x && (_ = 1), T() && L());
  }),
    (s._awkMotionChange = () => {
      isReducedMotion() ? (I(), (_ = 1), T() && L()) : T() ? L() : f === 0 && ((_ = 0), i == null || i.clear());
    }));
  const O = (ee, box) => {
      const X = box || s.getBoundingClientRect();
      ((u = {
        x: Math.min(1, Math.max(0, (ee.clientX - X.left) / X.width)) * h,
        y: Math.min(1, Math.max(0, (ee.clientY - X.top) / X.height)) * d,
      }),
        isReducedMotion() && E(1));
    },
    k = () => {
      ((u = null), isReducedMotion() && E(1));
    };
  (t.addEventListener("pointermove", O),
    t.addEventListener("pointerleave", (ee) => {
      ee.pointerType !== "touch" && k();
    }),
    t.addEventListener("pointerdown", (ee) => {
      ee.pointerType === "touch" && O(ee);
    }),
    t.addEventListener("pointerup", (X) => X.pointerType === "touch" && k()));
  // Parmak: dinleyiciler pencerede ve görselin kutusuna bakılır; dokunuş kartın dışında başlasa da, sayfa kayarken de
  // görsel parmağı izler (tarayıcı kaydırmayı devralınca pointer olayları kesilir, dokunma olayları sürer). passive: kaydırma engellenmez.
  const FG = (ee) => {
      const X = ee.touches[0];
      if (!X || !f || (!p && !isReducedMotion())) return;
      const Y = s.getBoundingClientRect();
      X.clientX >= Y.left && X.clientX <= Y.right && X.clientY >= Y.top && X.clientY <= Y.bottom ? O({ clientX: X.clientX, clientY: X.clientY }, Y) : u && k();
    },
    FE = () => u && k();
  (window.addEventListener("touchstart", FG, { passive: !0 }),
    window.addEventListener("touchmove", FG, { passive: !0 }),
    window.addEventListener("touchend", FE, { passive: !0 }),
    window.addEventListener("touchcancel", FE, { passive: !0 }));
  let G = 0;
  const j = new ResizeObserver(() => {
    (clearTimeout(G), (G = setTimeout(w, a ? 150 : 0)));
  });
  j.observe(s);
  const W = new IntersectionObserver(
    ([ee]) => {
      ((f = ee.isIntersecting ? Math.max(ee.intersectionRatio, 0.001) : 0),
        T() ? L() : I(),
        !f && !isReducedMotion() && _ > 0 && ((_ = 0), i == null || i.clear()));
    },
    { threshold: [0, 0.25] },
  );
  (W.observe(s),
    (s._awkRelease = () => {
      var ee;
      (I(),
        clearTimeout(G),
        j.disconnect(),
        W.disconnect(),
        window.removeEventListener("touchstart", FG),
        window.removeEventListener("touchmove", FG),
        window.removeEventListener("touchend", FE),
        window.removeEventListener("touchcancel", FE),
        (ee = a == null ? void 0 : a.dispose) == null || ee.call(a),
        (a = null),
        i == null || i.release(),
        (i = null),
        (s._awkWarm = null),
        (s._awkMotionChange = null),
        (s._awkRelease = null),
        // CLONE: Next keeps a left route's DOM (hidden) and shows the same nodes again on back; let them re-initialise.
        delete s.dataset.ready);
    }));
}

/** bundle `lV` (L47112) — used by: scroll/navigation */
export function releaseVisuals(s?: ParentNode | null): void {
  s == null ||
    s.querySelectorAll("canvas[data-visual][data-ready]").forEach((e) => {
      var t;
      return (t = e._awkRelease) == null ? void 0 : t.call(e);
    });
}

/** bundle `sL`: warm the page's visuals one by one in idle time */
function warmVisuals() {
  const s = [...document.querySelectorAll("canvas[data-visual][data-ready]")].filter((n) => n._awkWarm && n.isConnected),
    e = window.requestIdleCallback || ((n) => setTimeout(() => n({ timeRemaining: () => 16 }), 200));
  let y = frameScrollY();
  const t = () => {
    var i;
    // telefonda kaydırma sürerken hazırlık bekler (shader derleme kareyi düşürür)
    if (isLowPower && y !== frameScrollY()) return ((y = frameScrollY()), void setTimeout(() => e(t), 250));
    const n = s.shift();
    if (!n) return;
    const visual = (i = n._awkWarm) == null ? void 0 : i.call(n);
    // sıradaki, bunun görselleri inip çözüldükten sonra
    Promise.resolve(visual == null ? void 0 : visual.loaded).then(() => e(t, { timeout: 2e3 }));
  };
  const start = () => e(t, { timeout: 2e3 });
  // Telefonda kartların görselleri (~450 KB) ilk kaydırmaya kadar inmez; sayfa açılışıyla yarışmasın.
  if (isLowPower && !y) window.addEventListener("scroll", start, { passive: !0, once: !0 });
  else start();
}

/** bundle `QE`, `eT` */
let warmScheduled = !1,
  motionListening = !1;

/** bundle `cV` */
function warmAfterLoad() {
  const s = () => setTimeout(warmVisuals, 3e3);
  document.readyState === "complete" ? s() : window.addEventListener("load", s, { once: !0 });
}

/** CLONE (no bundle counterpart): an element of a route Next keeps hidden after leaving it (its container display:none). */
export const isInHiddenRoute = (e) => {
  const c = e.closest('[data-barba="container"]');
  return !!c && getComputedStyle(c).display === "none";
};

/** bundle `uV` (L47135) — used by: core/page */
export function initVisuals(s: ParentNode = document): void {
  (motionListening ||
    ((motionListening = !0),
    document.addEventListener("awk:motion-change", () => {
      document.querySelectorAll("canvas[data-visual][data-ready]").forEach((e) => {
        var t;
        return (t = e._awkMotionChange) == null ? void 0 : t.call(e);
      });
    })),
    s.querySelectorAll("canvas[data-visual]:not([data-ready])").forEach((e) => isInHiddenRoute(e) || initVisual(e)),
    warmScheduled ? setTimeout(warmVisuals, 3e3) : ((warmScheduled = !0), warmAfterLoad()));
}
