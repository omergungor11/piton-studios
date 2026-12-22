// @ts-nocheck
/* eslint-disable */
/**
 * sections/statement — studio-description + pre-footer-spacer scroll scenes
 * Unit: sections · Port of reference/assets/script.pretty.js L51522–51589.
 */
import { hv2Root } from "@/components/home-v2/runtime/core/root";
import { ScrollTrigger } from "@/components/home-v2/runtime/core/lib";
import { isTouchLayout } from "@/components/home-v2/runtime/core/config";

let od = null,
  ox = 0;
const CL = 10,
  // Yazı bölüm ekrana girerken netleşir (ENTER), sabitlenince hemen okunur; taslakta 2.55 ekran süren sabitleme 1.05'e indi.
  ENTER = 0.6,
  Ro = { fadeOut: 0.35, after: 0.1, pin: 1.05, pinNarrow: 1.05 },
  Sb = () => (window.matchMedia("(max-width: 899px)").matches ? Ro.pinNarrow : Ro.pin);
function LW() {
  return ox;
}
function FT() {
  (od && document.removeEventListener("awk:motion-change", od), (od = null), (ox = 0));
  const s = document.querySelector(".studio-description");
  if (s) {
    const t = s.parentElement;
    t && (t.style.overflow = "clip");
    const n = s.offsetHeight,
      i = (a) => {
        const l = Sb(),
          h = 1 - Ro.after / l,
          d = h - Ro.fadeOut / l;
        ox = Math.min(1, Math.max(0, (a - d) / (h - d)));
        const f = s.querySelector(".studio-description__text");
        if (!f) return;
        if (hv2Root().classList.contains("reduce-motion")) {
          ((f.style.opacity = "1"), (f.style.filter = "none"));
          return;
        }
        const arrive = 1 - s.getBoundingClientRect().top / (window.innerHeight * ENTER),
          p = a <= 0 ? arrive : a > d ? (h - a) / (h - d) : 1,
          m = Math.min(1, Math.max(0, p)),
          g = (1 - m) * CL;
        ((f.style.opacity = m), (f.style.filter = `blur(${g}px)`));
      },
      r = (a) => {
        s.dataset.autoscrollStopAt = String(Math.round(a.start + 0.2 * (a.end - a.start)));
      },
      o = ScrollTrigger.create({
        trigger: s,
        start: "top top",
        end: () => `+=${n * Sb()}`,
        markers: !1,
        pin: ".studio-description__content",
        pinSpacing: !0,
        anticipatePin: 1,
        fastScrollEnd: !0,
        onUpdate: (a) => i(a.progress),
        onRefresh: (a) => r(a),
      });
    ScrollTrigger.create({ trigger: s, start: "top bottom", end: "top top", onUpdate: () => i(0) });
    (r(o), (od = () => i(o.progress)), document.addEventListener("awk:motion-change", od), i(o.progress));
  }
  const e = document.querySelector(".pre-footer-spacer");
  if (e) {
    const t = e.parentElement;
    t && (t.style.overflow = "clip");
    const n = e.offsetHeight;
    ScrollTrigger.create({
      trigger: e,
      start: "top top",
      // telefonda içi boş bu duraklama yarım: footer'a inerken ölü kaydırma kalmasın (masaüstü n)
      end: () => `+=${isTouchLayout() ? Math.round(n * 0.45) : n}`,
      markers: !1,
      pin: ".pre-footer-spacer__content",
      pinSpacing: !0,
      anticipatePin: 1,
      fastScrollEnd: !0,
    });
  }
}
export { CL as STATEMENT_BLUR_PX, LW as getStatementProgress, FT as initStatementScenes };
