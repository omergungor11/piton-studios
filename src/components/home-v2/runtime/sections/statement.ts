// @ts-nocheck
/* eslint-disable */
/**
 * sections/statement — studio-description + pre-footer-spacer scroll scenes
 * Unit: sections · Port of reference/assets/script.pretty.js L51522–51589.
 */
import { hv2Root } from "@/components/home-v2/runtime/core/root";
import { ScrollTrigger } from "@/components/home-v2/runtime/core/lib";
import { isTouchLayout } from "@/components/home-v2/runtime/core/config";
import { isLowPower } from "@/components/home-v2/runtime/core/frame";

let od = null,
  ox = 0;
const CL = 10,
  // Yazı bölüm ekrana girerken netleşir (ENTER), sabitlenince hemen okunur; taslakta 2.55 ekran süren sabitleme 1.05'e indi.
  ENTER = 0.6,
  // Telefonda daha kısa: gl/scene `TOUCH` ile birlikte ayarlanır.
  Ro = { fadeOut: 0.35, after: 0.1, pin: 1.05 },
  RoTouch = { fadeOut: 0.25, after: 0.05, pin: 0.65 },
  timing = () => (isTouchLayout() ? RoTouch : Ro);
function LW() {
  return ox;
}
function FT() {
  (od && document.removeEventListener("awk:motion-change", od), (od = null), (ox = 0));
  const s = document.querySelector(".studio-description");
  if (s) {
    const t = s.parentElement;
    t && (t.style.overflow = "clip");
    let shown = "";
    const n = s.offsetHeight,
      content = s.querySelector(".studio-description__content"),
      f = s.querySelector(".studio-description__text"),
      i = (a) => {
        const { pin: l, after, fadeOut } = timing(),
          h = 1 - after / l,
          d = h - fadeOut / l;
        ox = Math.min(1, Math.max(0, (a - d) / (h - d)));
        if (!f) return;
        if (hv2Root().classList.contains("reduce-motion")) {
          ((shown = ""), (f.style.opacity = "1"), (f.style.filter = "none"));
          return;
        }
        const p = a <= 0 ? 1 - s.getBoundingClientRect().top / (window.innerHeight * ENTER) : a > d ? (h - a) / (h - d) : 1,
          m = Math.min(1, Math.max(0, p)),
          // Telefonda blur tam piksellerle değişir: yazı her karede değil, en çok on kez yeniden çizilir.
          g = isLowPower ? Math.round((1 - m) * CL) : (1 - m) * CL,
          key = `${m} ${g}`;
        key !== shown && ((shown = key), (f.style.opacity = m), (f.style.filter = isLowPower && !g ? "none" : `blur(${g}px)`));
      },
      r = (a) => {
        s.dataset.autoscrollStopAt = String(Math.round(a.start + 0.2 * (a.end - a.start)));
      },
      o = ScrollTrigger.create({
        trigger: s,
        start: "top top",
        end: () => `+=${(isTouchLayout() ? content.offsetHeight : n) * timing().pin}`,
        markers: !1,
        // Telefonda CSS sticky sabitler (home-v2.css "native-scroll"): kodla sabitleme girişte ve çıkışta zıplıyor.
        pin: isTouchLayout() ? !1 : content,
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
  if (e && !isTouchLayout()) {
    const t = e.parentElement;
    t && (t.style.overflow = "clip");
    const n = e.offsetHeight;
    ScrollTrigger.create({
      trigger: e,
      start: "top top",
      end: () => `+=${n}`,
      markers: !1,
      pin: ".pre-footer-spacer__content",
      pinSpacing: !0,
      anticipatePin: 1,
      fastScrollEnd: !0,
    });
  }
}
export { CL as STATEMENT_BLUR_PX, LW as getStatementProgress, FT as initStatementScenes };
