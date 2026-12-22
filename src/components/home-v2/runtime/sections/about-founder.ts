// @ts-nocheck
/* eslint-disable */
/**
 * sections/aboutFounder — about pin / founder stage scroll progress, founder name split, scroll-word
 * Unit: sections · Port of reference/assets/script.pretty.js L45552–45674.
 */
import { isTouchLayout } from "@/components/home-v2/runtime/core/config";
import { hasMoved, isFar, layoutVersion, qsaCached, scheduleFrameJob } from "@/components/home-v2/runtime/core/dom";
import { scrollShiftOf, scrollShiftAt } from "@/components/home-v2/runtime/core/scroll";
import { setAutoscrollStopAt, setAutoscrollStopAtRaw } from "@/components/home-v2/runtime/scroll/autoscroll";
import { isReducedMotion as cn, clamp01 as Ds, splitMaskWords as Lf, readWholeText as $P, hiddenText as YP, kG, DG, OG, zG, HG, VG } from "@/components/home-v2/runtime/sections/reveal";

let HE = !1;
function x9(s) {
  if (s._awkWords) return s._awkWords;
  const e = document.createTreeWalker(s, NodeFilter.SHOW_TEXT),
    t = [];
  for (; e.nextNode(); ) t.push(e.currentNode);
  const n = $P(s);
  for (const i of t) {
    const r = document.createDocumentFragment();
    for (const o of i.textContent.split(/(\s+)/)) {
      if (!o) continue;
      if (/^\s+$/.test(o)) {
        r.appendChild(YP(o));
        continue;
      }
      const a = document.createElement("span");
      ((a.className = "scroll-word"), a.setAttribute("aria-hidden", "true"), (a.textContent = o), r.appendChild(a));
    }
    i.replaceWith(r);
  }
  return (s.append(n), (s._awkWords = [...s.querySelectorAll(".scroll-word")]), s._awkWords);
}
const GE = (s, e) => (s / HG) * e;
/** Hesaplanmış stilden gelen, boyut değişene kadar sabit ölçüler. */
function styleOf(t, read) {
  const v = layoutVersion();
  return t._awkStyle && t._awkStyle.v === v ? t._awkStyle : (t._awkStyle = { v, ...read() });
}
/** bundle `QP`, okuma yarısı. Yerinden oynamayan öğe tek rect ile geçilir. */
function measureAbout() {
  const s = window.innerHeight,
    y = window.scrollY, // rect'lerle toplanır: Lenis aynı karede kaydırmış olabilir
    e = cn(),
    writes = [];
  (qsaCached(".founder__stage").forEach((t) => {
    const a = t.getBoundingClientRect();
    if (!hasMoved(t, a, y)) return;
    const n = t.querySelector(".founder__pin"),
      i = t.querySelector(".founder__name"),
      style = styleOf(t, () => {
        const c = getComputedStyle(t);
        return {
          sticky: getComputedStyle(n).position === "sticky",
          from: parseFloat(c.getPropertyValue("--reveal-from")) || 1.05,
          to: parseFloat(c.getPropertyValue("--reveal-to")) || 0.4,
        };
      });
    let r, o;
    if (e) r = o = 1;
    else if (style.sticky) {
      const l = s * VG,
        shift = scrollShiftOf(t);
      ((r = o = Ds((l - a.top) / Math.max(1, a.height - s + l))), writes.push(() => setAutoscrollStopAt(t, y + a.top + a.height - s, shift)));
    } else {
      const p = t.querySelector(".founder__portrait").getBoundingClientRect(),
        l = p.top + p.height / 2;
      r = Ds((s * style.from - l) / (s * Math.max(0.1, style.from - style.to)));
      const d = i == null ? void 0 : i.getBoundingClientRect();
      o = d ? Ds((s * 0.85 - d.top) / (s * 0.4)) * 0.5 : r;
    }
    const p = r.toFixed(4),
      np = o.toFixed(4);
    writes.push(() => {
      (t._awkP !== p && ((t._awkP = p), t.style.setProperty("--p", p)), i && i._awkP !== np && ((i._awkP = np), i.style.setProperty("--np", np)));
    });
  }),
    qsaCached(".founder__statement, .about__copy > p").forEach((t) => {
      var g;
      const n = x9(t),
        i = t.getBoundingClientRect();
      if (!hasMoved(t, i, y)) return;
      const r = t.closest(".home-about"),
        o = r == null ? void 0 : r.querySelector(".about__pin"),
        style = styleOf(t, () => ({
          sticky: !!o && !isTouchLayout() && getComputedStyle(o).position === "sticky",
          pad: r ? parseFloat(getComputedStyle(r).paddingBottom) || 0 : 0,
        }));
      let a = null;
      const l = r != null && r.hasAttribute("data-orb-reveal") ? 0 : s * 0.25;
      if (style.sticky) {
        const v = style.pad,
          height = o.offsetHeight,
          _ = `${Math.ceil(height + Math.max(0, GE(n.length, s) - l) + v)}px`;
        // Yalnız boyut değişince yazılır; aşağıdaki rect yeni yüksekliği görmeli.
        r.style.minHeight !== _ && (r.style.minHeight = _);
        const x = r.getBoundingClientRect(),
          b = Math.max(1, x.height - height - v);
        a = { top: x.top, range: Math.min(GE(n.length, s), l + b) };
      }
      // Telefonda bölüm değil içindeki pin sabit durur (gl/scene holdBySticky); yazı pin kaymaya başlayınca yanar.
      const reveal = a ? null : t.closest("[data-orb-reveal]"),
        c = reveal && isTouchLayout() ? o : reveal,
        u = s * 0.4 + i.height,
        h = c ? i.top - c.getBoundingClientRect().top : s * 0.85,
        shift = scrollShiftOf(t),
        d = i.top - shift,
        at = a ? y + a.top - (l - a.range) : c ? y + i.top - (h - u) : y + i.top - (s * 0.45 - i.height);
      writes.push(() => setAutoscrollStopAt(t, at, shift));
      if (!a && (g = t.parentElement) != null && g.hasAttribute("data-autoscroll-stop")) {
        const v = y + i.top - shift,
          _ = scrollShiftAt(t),
          x = (T) => v - T + _(T);
        let b = v - s * 0.85,
          S = b + s * 2;
        for (let T = 0; T < 24; T++) {
          const E = (b + S) / 2;
          x(E) > s * 0.85 ? (b = E) : (S = E);
        }
        writes.push(() => setAutoscrollStopAtRaw(t.parentElement, S));
      }
      if (!e && isFar(i, s)) return;
      let f = e ? 1 : Ds((h - (c ? d : i.top)) / u);
      !e && a && (f = Ds((l - a.top) / a.range));
      const p = 4,
        m = f * (n.length + p);
      writes.push(() =>
        n.forEach((v, _) => {
          const lit = Ds((m - _) / p).toFixed(3);
          v._awkLit !== lit && ((v._awkLit = lit), v.style.setProperty("--lit", lit));
        }),
      );
    }));
  return () => writes.forEach((write) => write());
}
function w9() {
  document.querySelectorAll(".founder__name:not([data-split])").forEach((s) => {
    ((s.dataset.split = "true"),
      s.setAttribute("aria-label", s.textContent.replace(/\s+/g, " ").trim()),
      s.querySelectorAll(".founder__first, .founder__last").forEach((e) => {
        const t = [...e.textContent.trim()];
        ((e.textContent = ""),
          e.setAttribute("aria-hidden", "true"),
          t.forEach((n, i) => {
            const r = document.createElement("span");
            ((r.className = "founder__char"), r.style.setProperty("--i", i), (r.textContent = n), e.appendChild(r));
          }));
      }));
  });
}
function S9() {
  w9();
  const s = scheduleAboutFounder;
  (HE || ((HE = !0), window.addEventListener("scroll", s, { passive: !0 }), window.addEventListener("resize", s, { passive: !0 })), s());
}
export { S9 as initAboutFounder };
export const scheduleAboutFounder = () => scheduleFrameJob(measureAbout);
