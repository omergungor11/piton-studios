// @ts-nocheck
/**
 * intro/counter — açılış ekranının sayacı (awkLoadingScreen.js'ten, eskiden loader.ts içindeydi).
 *
 * Ayrı dosyada, çünkü sayaç 3B motoru (runtime/boot) inerken de çalışır: runtime-host `startEarlyCount` ile başlatır,
 * loader.ts motor gelince `takeEarlyCount` ile kaldığı yerden devralır. Bu dosya ana pakete girer: three, gsap ya da
 * onları çeken bir modül import etme.
 */
/* eslint-disable */
import { hv2Root } from "@/components/home-v2/runtime/core/root";
import { CSS_EASE_OUT } from "@/components/home-v2/runtime/core/ease";
import { LETTER_ROLL_MS, LETTER_ROLL_STAGGER_MS } from "@/components/home-v2/runtime/chrome/letter-roll";

const clamp01 = (x) => Math.min(1, Math.max(0, x));

/** bundle `yX` */
const DIGIT_ROLL_MS = LETTER_ROLL_MS;
/** bundle `xX` */
const DIGIT_STAGGER_MS = LETTER_ROLL_STAGGER_MS;
/** bundle `wX` */
const DIGIT_EASE = CSS_EASE_OUT;
/** bundle `SA` */
const DIGIT_CATCH_UP = 2;

/** bundle `SX` — the rolling three-digit counter. Returns `set(progress 0..1)` with a `settled()` promise. */
export function createCounter(screen) {
  const value = screen.querySelector(".loader__count-value");
  if (!value) return () => {};
  const line = (text, next) => {
      const el = document.createElement("span");
      el.className = next ? "loader__digit-line loader__digit-line--next" : "loader__digit-line";
      el.textContent = text;
      return el;
    },
    digits = [...value.textContent.trim().padStart(3, "0")].map((char) => {
      const mask = document.createElement("span");
      mask.className = "loader__digit";
      const track = document.createElement("span");
      track.className = "loader__digit-track";
      const shown = line(char, false),
        next = line(char, true);
      track.append(shown, next);
      mask.append(track);
      return { shown, next, track, char, wanted: char, rolling: null };
    });
  value.textContent = "";
  digits.forEach((d) => value.append(d.track.parentNode));
  const roll = (d, delay, catchUp = false) => {
      if (d.rolling || d.wanted === d.char) return;
      if (hv2Root().classList.contains("reduce-motion") || !d.track.animate) {
        d.char = d.wanted;
        d.shown.textContent = d.char;
        return;
      }
      const to = d.wanted;
      d.next.textContent = to;
      const anim = d.track.animate([{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }], {
        duration: DIGIT_ROLL_MS / (catchUp ? DIGIT_CATCH_UP : 1),
        delay,
        easing: DIGIT_EASE,
        fill: "forwards",
      });
      d.rolling = anim;
      anim.onfinish = () => {
        d.char = to;
        d.shown.textContent = to;
        anim.cancel();
        d.rolling = null;
        roll(d, 0, true);
      };
    },
    set = (progress) => {
      const text = String(Math.round(clamp01(progress) * 100)).padStart(3, "0");
      let n = 0;
      digits.forEach((d, i) => {
        if (d.wanted !== text[i]) {
          d.wanted = text[i];
          if (d.rolling) d.rolling.playbackRate = DIGIT_CATCH_UP;
          else roll(d, n++ * DIGIT_STAGGER_MS);
        }
      });
    };
  set.settled = () =>
    new Promise((resolve) => {
      const check = () => (digits.every((d) => !d.rolling && d.char === d.wanted) ? resolve() : requestAnimationFrame(check));
      check();
    });
  return set;
}

/** Motor inerken sayacın yaklaştığı ama geçmediği değer; kalanını gerçek ilerleme doldurur. */
const EARLY_CEILING = 85;
/** Yaklaşma hızı (ms): 4G'de motor ~1 sn'de, yavaş ağda ~3 sn'de iner. */
const EARLY_TAU = 1800;

/** Logo, sayaçla birlikte koyu griden beyaza döner. */
export function paintEmblem(emblem, shown) {
  const grey = Math.round(80 + shown * 1.75);
  emblem?.querySelector("path")?.setAttribute("fill", `rgb(${grey}, ${grey}, ${grey})`);
}

let early = null;

export function startEarlyCount() {
  const screen = document.getElementById("loading-screen");
  // Site içi geçişte sayaç gösterilmez (chrome.tsx LoadingScreen).
  if (early || !screen || "hv2Quick" in document.documentElement.dataset) return;
  // Hareket azaltma sınıfını motor koyar, burada henüz yok: sayaç eskisi gibi motorla başlar.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const emblem = screen.querySelector(".loading-screen__emblem"),
    run = { counter: createCounter(screen), startedAt: performance.now(), shown: 0, frame: 0 },
    tick = () => {
      run.shown = EARLY_CEILING * (1 - Math.exp(-(performance.now() - run.startedAt) / EARLY_TAU));
      paintEmblem(emblem, run.shown);
      run.counter(run.shown / 100);
      run.frame = requestAnimationFrame(tick);
    };
  early = run;
  run.frame = requestAnimationFrame(tick);
}

/** Erken sayacı durdurur ve verir; başlamadıysa null. */
export function takeEarlyCount() {
  const run = early;
  early = null;
  if (run) cancelAnimationFrame(run.frame);
  return run;
}
