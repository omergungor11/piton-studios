// @ts-nocheck
/* eslint-disable */
/**
 * sections/industries — about-steps (industries) pin + counter
 * Unit: sections · Port of reference/assets/script.pretty.js L45453–45551.
 */
import { forgetPlaces, hasMoved, layoutVersion, qsaCached, scheduleFrameJob } from "@/components/home-v2/runtime/core/dom";
import { scrollShiftOf } from "@/components/home-v2/runtime/core/scroll";
import { setAutoscrollStopAt } from "@/components/home-v2/runtime/scroll/autoscroll";
import { animateDigits as eL } from "@/components/home-v2/runtime/sections/services";
import { isReducedMotion as cn, clamp01 as Ds, splitMaskWords as Lf, readWholeText as $P, hiddenText as YP, kG, DG, OG, zG, HG, VG } from "@/components/home-v2/runtime/sections/reveal";

const BE = 0.15;
let zE = !1;
/** Bölümün parçaları; konum türü (sticky mi) boyut değişene kadar sabit. */
function partsOf(t) {
  const v = layoutVersion();
  if (t._awkParts && t._awkParts.v === v) return t._awkParts;
  const n = t.querySelector(".about-steps__pin"),
    i = t.querySelector(".about-steps__track"),
    r = [...i.querySelectorAll(".about-step:not(.about-step--cta)")];
  b9(t, r);
  return (t._awkParts = {
    v,
    n,
    i,
    r,
    o: getComputedStyle(n).position === "sticky",
    marks: r.map((p) => p.querySelector(".about-step__clients") || p),
  });
}
/** bundle `ZP`, okuma yarısı. Bölüm yerinden oynamadıysa tek rect ile biter. */
function measureSteps() {
  const s = window.innerWidth,
    e = window.innerHeight,
    y = window.scrollY, // rect'lerle toplanır: Lenis aynı karede kaydırmış olabilir
    writes = [];
  qsaCached(".about-steps").forEach((t) => {
    const { n, i, r, o, marks } = partsOf(t),
      box = t.getBoundingClientRect();
    if (!hasMoved(t, box, y)) return;
    let a = 1,
      height = "",
      transform = "",
      // Rect'ler şeridin önceki kaymasını taşır; yenisiyle farkı aşağıda eklenir.
      slid = 0,
      m = 0;
    if (o) {
      const p = Math.max(0, i.scrollWidth - n.clientWidth),
        v = y + box.top,
        before = i._awkX || 0,
        shift = scrollShiftOf(t);
      ((m = p), (height = `${Math.ceil(n.getBoundingClientRect().height + p * zG)}px`));
      cn() || (a = Math.min(1, Math.max(0, -box.top / Math.max(1, p * zG))));
      const x = (-a * p).toFixed(1);
      ((transform = `translate3d(${x}px, 0, 0)`), (slid = x - before));
      [...i.children].forEach((_) => {
        const w = _.getBoundingClientRect(),
          b = w.left - before + w.width / 2,
          S = p ? Math.min(1, Math.max(0, (b - s * 0.35) / p)) : 0;
        writes.push(() => setAutoscrollStopAt(_, v + S * p * zG, shift));
      });
      writes.push(() => (i._awkX = +x));
    } else
      writes.push(() => {
        ((i._awkX = 0), [...i.children].forEach(
          (p) => (p.dataset.autoscrollStopAt !== void 0 || !p.hasAttribute("data-autoscroll-stop")) && setAutoscrollStopAt(p, null),
        ));
      });
    const p = a.toFixed(4);
    writes.push(() => {
      // Yükseklik değişti: alttaki her şey kaydı, sıradaki karede bir kez daha ölçülür.
      (t._awkHeight ?? "") !== height && ((t._awkHeight = height), (t.style.height = height), forgetPlaces(), scheduleIndustries());
      (i._awkMove ?? "") !== transform && ((i._awkMove = transform), (i.style.transform = transform));
      t._awkP !== p && ((t._awkP = p), t.style.setProperty("--p", p));
    });
    const rects = r.map((q) => q.getBoundingClientRect());
    let l = s * 0.35;
    if (o && r.length) {
      const q = rects[rects.length - 1],
        g = q.left + slid + q.width / 2 - (1 - a) * m;
      g > l && (l += (g - l) * Ds((a - (1 - BE)) / BE));
    }
    let c = 0,
      u = 1 / 0;
    rects.forEach((g, q) => {
      const v = Math.abs(o ? g.left + slid + g.width / 2 - l : g.top + g.height / 2 - e / 2);
      v < u && ((u = v), (c = q));
    });
    const h = t._awkActive === void 0,
      seen = r.map((q, k) => (o ? k <= c && marks[k].getBoundingClientRect().top < e * 0.95 : rects[k].top < e * 0.85));
    writes.push(() => {
      r.forEach((q, k) => _9(q, seen[k], h));
      if (t._awkActive === c) return;
      ((t._awkActive = c),
        r.forEach((q, k) => q.classList.toggle("is-active", k === c)),
        t.style.setProperty("--i", c),
        eL(t.querySelector(".about-steps__counter"), c));
      const f = t.querySelector(".about-steps__current");
      f && (f.textContent = String(c + 1).padStart(2, "0"));
    });
  });
  return () => writes.forEach((write) => write());
}
function _9(s, e, t) {
  s._awkSeen !== e &&
    ((s._awkSeen = e),
    t && (s.classList.add("is-instant"), requestAnimationFrame(() => requestAnimationFrame(() => s.classList.remove("is-instant")))),
    s.classList.toggle("is-seen", e));
}
function b9(s, e) {
  if (s._awkSetUp) return;
  s._awkSetUp = !0;
  const t = s.querySelector(".about-steps__counter");
  if (t && !t.childElementCount) {
    const n = document.createElement("span");
    ((n.className = "about-steps__digits"),
      e.forEach((r, o) => {
        const a = document.createElement("span");
        ((a.textContent = String(o + 1).padStart(2, "0")), n.append(a));
      }));
    const i = document.createElement("span");
    ((i.className = "about-steps__total"), (i.textContent = `/${String(e.length).padStart(2, "0")}`), t.append(n, i));
  }
  e.forEach((n) => {
    const i = n.querySelector(".about-step__clients");
    i &&
      [...i.children].forEach((r, o) => {
        if (!r.querySelector(":scope > .about-step__client-line")) {
          const a = document.createElement("span");
          ((a.className = "about-step__client-line"), a.append(...r.childNodes), r.append(a));
        }
        r.style.setProperty("--k", o);
      });
  });
}
function y9() {
  const s = scheduleIndustries;
  (zE || ((zE = !0), window.addEventListener("scroll", s, { passive: !0 }), window.addEventListener("resize", s, { passive: !0 })), s());
}
export { y9 as initIndustries };
export const scheduleIndustries = () => scheduleFrameJob(measureSteps);
