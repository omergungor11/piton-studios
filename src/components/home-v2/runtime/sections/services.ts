// @ts-nocheck
/* eslint-disable */
/**
 * sections/services — services list: active row, folds, counter, ticks
 * Unit: sections · Port of reference/assets/script.pretty.js L45675–45885.
 */
import { isTouchLayout } from "@/components/home-v2/runtime/core/config";
import { hv2Root } from "@/components/home-v2/runtime/core/root";
import { gsap } from "@/components/home-v2/runtime/core/lib";
import { forgetPlaces, hasMoved, qsaCached, scheduleFrameJob } from "@/components/home-v2/runtime/core/dom";
import { scrollShiftOf } from "@/components/home-v2/runtime/core/scroll";
import { setAutoscrollStopAt } from "@/components/home-v2/runtime/scroll/autoscroll";
import { isReducedMotion as cn, clamp01 as Ds, splitMaskWords as Lf, readWholeText as $P, hiddenText as YP, kG, DG, OG, zG, HG, VG } from "@/components/home-v2/runtime/sections/reveal";

let VE = !1;
/** Satırlar; ilk seferde gövdeleri katlanır kutuya alınır. */
function rowsOf(e) {
  if (e._awkRows && e._awkRows.every((d) => d.isConnected)) return e._awkRows;
  const t = [...e.querySelectorAll(".service")];
  t.forEach((d) => {
    const f = d.querySelector(":scope > .service__body");
    if (f && !f.parentElement.classList.contains("service__fold")) {
      const p = document.createElement("div");
      ((p.className = "service__fold"), f.before(p), p.append(f));
    }
    // Telefonda bütün satırlar açık durur (home-v2.css "native-scroll"): kaydırırken boyu değişen satır sayfayı zıplatıyor.
    d._awkFold = !isTouchLayout() && !!d.querySelector(".service__fold");
  });
  return (e._awkRows = t);
}
/** bundle `M9`, okuma yarısı. Liste yerinden oynamadıysa tek rect ile biter. */
function measureServices() {
  const s = window.innerHeight / 2,
    y = window.scrollY, // rect'lerle toplanır: Lenis aynı karede kaydırmış olabilir
    writes = [];
  qsaCached(".services").forEach((e) => {
    const t = rowsOf(e),
      moved = hasMoved(e, e.getBoundingClientRect(), y);
    if (!moved && e._awkFoldWidth === window.innerWidth) return;
    const enter = measureEnter(e);
    enter && writes.push(enter);
    if (!t.length) {
      e._awkFoldWidth = window.innerWidth;
      return;
    }
    if (e._awkFoldWidth !== window.innerWidth) {
      e._awkFoldWidth = window.innerWidth;
      const d = Math.max(
        0,
        ...t.map((f) => {
          var p;
          return ((p = f.querySelector(".service__body")) == null ? void 0 : p.scrollHeight) || 0;
        }),
      );
      // Yalnız genişlik değişince: aşağıdaki rect'ler yeni kat yüksekliğini görmeli.
      d && e.style.setProperty("--fold-h", `${d}px`);
      // Sayaç dar ekranda yazılmıyordu; genişleyince yerini alsın.
      e._awkDigits && writes.push(() => writePos(e, e._awkDigits.x));
    }
    const n = [],
      i = parseFloat(getComputedStyle(hv2Root()).fontSize) || 16,
      r = isTouchLayout() ? 0 : (parseFloat(e.style.getPropertyValue("--fold-h")) || 0) + 1.25 * i,
      shift = scrollShiftOf(e);
    let o = 0;
    t.forEach((d, f) => {
      const p = d.getBoundingClientRect(),
        // Katın yüksekliği + üst boşluğu; CSS'te ikisi de --fold-open ile çarpılır (.service__fold).
        g = d._awkFold ? (parseFloat(d._awkOpen) || 0) * r : 0,
        v = p.top - o;
      o += g;
      const _ = v + (p.height - g + r) / 2,
        x = y + _ - s;
      n.push(_);
      const b = f === 0 ? e.closest("section") : null,
        at = b ? Math.min(x, y + b.getBoundingClientRect().top) : x;
      writes.push(() => setAutoscrollStopAt(d, at, shift));
    });
    const a = 2,
      l = Math.max(
        0,
        n.findLastIndex((d) => d <= s + a),
      ),
      c = n.findIndex((d) => d >= s - a),
      u = c < 0 ? t.length - 1 : c,
      h = Math.min(Math.max(e._awkActive ?? l, l), u);
    e._awkActive !== h &&
      writes.push(() => {
        ((e._awkActive = h),
          e.style.setProperty("--i", h),
          eL(e, h, (d) => tL(e, d)),
          A9(e),
          t.forEach((d, f) => d.classList.toggle("is-active", f === h)),
          e.querySelectorAll(".services__ticks span").forEach((d, f) => d.classList.toggle("is-active", f <= h)));
      });
  });
  return () => writes.forEach((write) => write());
}
const E9 = 0.7,
  hb = 4.7 / E9;
/** Sayacın konumu yalnız rakamlara yazılır (listeye yazmak bütün satırların stilini her karede yeniden hesaplatıyordu); sayaç gizliyse hiç. */
function writePos(s, x) {
  const digits = (s._awkDigitsEl ??= s.querySelector(".services__digits, .about-steps__digits"));
  digits && window.innerWidth >= 900 && digits.style.setProperty("--pos", x.toFixed(4));
}
function eL(s, e, t) {
  var r;
  if (!s) return;
  const n = s._awkDigits ?? (s._awkDigits = { x: e, v: 0, target: e, running: !1 });
  if (
    ((n.target = e),
    (n.onStep = t),
    (cn() || n.x === void 0) && ((n.x = e), (n.v = 0)),
    writePos(s, n.x),
    (r = n.onStep) == null || r.call(n, n.x),
    n.running || n.x === e)
  )
    return;
  n.running = !0;
  const i = (o, a) => {
    var u;
    const l = Math.min(0.05, a / 1e3);
    cn() && ((n.x = n.target), (n.v = 0));
    const c = hb * hb * (n.target - n.x) - 2 * hb * n.v;
    ((n.v += c * l),
      (n.x += n.v * l),
      Math.abs(n.target - n.x) < 5e-4 && Math.abs(n.v) < 0.005 && ((n.x = n.target), (n.v = 0), (n.running = !1), gsap.ticker.remove(i)),
      writePos(s, n.x),
      (u = n.onStep) == null || u.call(n, n.x));
  };
  gsap.ticker.add(i);
}
const T9 = 0.35;
function tL(s, e) {
  if (isTouchLayout()) return;
  ((s._awkPos = e),
    s.querySelectorAll(".service").forEach((t, n) => {
      const i = Math.max(0, 1 - Math.abs(e - n)),
        open = Math.max(i, t._awkPeek || 0).toFixed(4);
      if (t._awkOpen === open) return;
      t._awkOpen = open;
      // Kalıtılmaz (@property --fold-open): satırın kalanı yeniden hesaplanmasın diye yalnız iki öğeye yazılır.
      t.querySelectorAll(":scope > .service__fold, :scope > .service__fold > .service__body").forEach((el) => el.style.setProperty("--fold-open", open));
    }));
}
function A9(s) {
  if (s._awkPeekBound || !window.matchMedia("(hover: hover)").matches) return;
  s._awkPeekBound = !0;
  let e = null,
    t = !1;
  const n = (r, o) => {
      const a = cn() ? 1 : 1 - Math.exp(-(o / 1e3) / (T9 / 3));
      let l = !0;
      (s.querySelectorAll(".service").forEach((c) => {
        const u = c === e ? 1 : 0,
          h = (c._awkPeek || 0) + (u - (c._awkPeek || 0)) * a;
        ((c._awkPeek = Math.abs(u - h) < 0.002 ? u : h), c._awkPeek !== u && (l = !1));
      }),
        tL(s, s._awkPos ?? 0),
        l && ((t = !1), gsap.ticker.remove(n)));
    },
    i = (r) => {
      r !== e && ((e = r), t || ((t = !0), gsap.ticker.add(n)));
    };
  (s.addEventListener("pointermove", (r) => {
    var o, a;
    r.pointerType !== "touch" && i(((a = (o = r.target).closest) == null ? void 0 : a.call(o, ".service")) || null);
  }),
    s.addEventListener("pointerleave", () => i(null)));
}
const WE = 0.95,
  R9 = 0.45;
/** bundle `C9` — sayacın girişi; yazacak bir şey varsa yazan fonksiyonu döndürür. */
function measureEnter(s) {
  const e = s.querySelector(".services__aside"),
    t = s.querySelector(".services__counter");
  if (!e || !t) return null;
  const n = window.innerHeight,
    i = e.getBoundingClientRect().top,
    r = cn() ? 1 : Math.min(1, Math.max(0, (n * WE - i) / (n * (WE - R9)))),
    o = (1 - (1 - r) * (1 - r)).toFixed(4);
  if (e._awkEnter === o) return null;
  return () => {
    ((e._awkEnter = o), t.style.setProperty("--enter", (1 - o).toFixed(4)), (e.style.opacity = o));
  };
}
function P9() {
  var e;
  const s = () => scheduleFrameJob(measureServices);
  (VE ||
    ((VE = !0),
    window.addEventListener("scroll", s, { passive: !0 }),
    window.addEventListener("resize", s, { passive: !0 }),
    (e = document.fonts) == null ||
      e.ready.then(() => {
        (document.querySelectorAll(".services").forEach((t) => {
          t._awkFoldWidth = 0;
        }),
          forgetPlaces(),
          s());
      })),
    s());
}
function nL(s, e) {
  let t = null,
    n = "idle",
    i = null,
    r = !1,
    o = () => {};
  const a = () =>
      hv2Root().classList.contains("reduce-motion") || hv2Root().classList.contains("intro-pending"),
    l = () => gsap.set(e, { clearProps: "opacity,transform" }),
    c = () => {
      (o(), (s.hidden = !r), (s.inert = !r));
    },
    u = () => {
      if ((c(), !r || a())) {
        ((t = null), (n = "idle"), l());
        return;
      }
      ((n = "entering"),
        (t = gsap.fromTo(
          e,
          { opacity: 0, yPercent: 115 },
          {
            ...kG,
            onComplete: () => {
              ((t = null), (n = "idle"), l());
            },
          },
        )));
    },
    h = (d) => {
      var f;
      (f = d.detail) != null && f.reduced && (t == null || t.kill(), (t = null), (n = "idle"), c(), l());
    };
  return (
    document.addEventListener("awk:motion-change", h),
    {
      update(d, f, p = () => {}, m = !1) {
        const g = m || a();
        if (!(!m && i === d && !(g && t))) {
          if (((i = d), (r = f), (o = p), f || (s.inert = !0), g)) {
            (t == null || t.kill(), (t = null), (n = "idle"), c(), l());
            return;
          }
          if (n !== "leaving") {
            if ((t == null || t.kill(), s.hidden)) {
              u();
              return;
            }
            ((n = "leaving"), (s.inert = !0), (t = gsap.to(e, { ...DG, onComplete: u })));
          }
        }
      },
      destroy() {
        (document.removeEventListener("awk:motion-change", h), t == null || t.kill(), (t = null), (n = "idle"), l());
      },
    }
  );
}
export { P9 as initServices, nL as createLineSwap, eL as animateDigits };
