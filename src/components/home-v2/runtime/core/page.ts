/**
 * core/page — bundle L48442–48567 (the tail of utils/awkAnimations.js).
 * `initPage` (bundle `pL`) starts every per-page behaviour for the page now in the document; it runs once at
 * boot and again each time a page enters. `updateFrame` (bundle `Zw`) is the part of the scroll handler that
 * lives outside WebGL: the frame's inset, the hero copy drifting away, the player's motion.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { isTouchLayout } from "@/components/home-v2/runtime/core/config";
import { hv2Root } from "@/components/home-v2/runtime/core/root";
import { gsap } from "@/components/home-v2/runtime/core/lib";
import { layoutVersion, qsaCached } from "@/components/home-v2/runtime/core/dom";
import { isLowPower } from "@/components/home-v2/runtime/core/frame";
import {
  TEXT_HIDDEN,
  TEXT_SHOWN,
  TEXT_STAGGER,
  FRAME_SCROLL_SCREENS,
  initReveals,
  initParallax,
} from "@/components/home-v2/runtime/sections/reveal";
import { initProductStack, initFocusStops, measureProductStack } from "@/components/home-v2/runtime/sections/product-stack";
import { initIndustries } from "@/components/home-v2/runtime/sections/industries";
import { initAboutFounder } from "@/components/home-v2/runtime/sections/about-founder";
import { initServices, createLineSwap } from "@/components/home-v2/runtime/sections/services";
import { initSurfaceLayers } from "@/components/home-v2/runtime/gl/surface-shader";
import { initBendCopies } from "@/components/home-v2/runtime/gl/bend-copy";
import { initVisuals } from "@/components/home-v2/runtime/visuals/product-visuals";
import { initFounderPortrait } from "@/components/home-v2/runtime/visuals/founder-portrait";
import { initChromeText } from "@/components/home-v2/runtime/visuals/chrome-text";
import { setFooterYear } from "@/components/home-v2/runtime/chrome/footer-email";

const REVEAL_TEXT = '[data-reveal="text"] > *'; // t6
const showText = (el: Element, delay = 0) => gsap.to(el, { ...TEXT_SHOWN, delay, overwrite: true }); // dL
const hideText = (el: Element) => {
  gsap.killTweensOf(el);
  gsap.set(el, TEXT_HIDDEN);
}; // n6

/** bundle `dT` */
const textObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const el = entry.target as any;
      if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
        if (!el._awkShown) {
          el._awkShown = true;
          showText(el);
        }
      } else if (entry.boundingClientRect.top > window.innerHeight || entry.boundingClientRect.bottom < 0) {
        el._awkShown = false;
        hideText(el);
      }
    });
  },
  { threshold: [0, 0.15] },
);

const HERO_DRIFT = 0.5; // i6
const narrow = window.matchMedia("(max-width: 899px)"); // s6
let resizeBound = false; // fT
let lastInset: string | null = null; // pT

/** bundle `r6` */
function bindResize() {
  if (resizeBound) return;
  resizeBound = true;
  window.addEventListener("resize", () => updateFrame(), { passive: true });
}

let lastProgress = 0; // mT
let playerEl: Element | null = null; // gT
let playerSwap: any = null; // nd
const MUSIC_STOP_MS = 400; // o6
let musicPlaying = false; // x0
let playerInView = false; // Yy
let musicTimer = 0; // vT

/** bundle `_T` */
const syncPlayer = () => {
  const controls = document.querySelector(".player__controls-wrapper");
  if (controls) setPlayerMotion(controls, playerInView && musicPlaying);
};

document.addEventListener("awk:music", (event: any) => {
  clearTimeout(musicTimer);
  if (event.detail.playing) {
    musicPlaying = true;
    syncPlayer();
  } else
    musicTimer = window.setTimeout(() => {
      musicPlaying = false;
      syncPlayer();
    }, MUSIC_STOP_MS);
});

/** bundle `fL` */
function setPlayerMotion(controls: Element, on: boolean) {
  const player = controls.closest(".player");
  if (!player) return;
  if (player !== playerEl) {
    playerSwap?.destroy();
    playerEl = player;
    playerSwap = createLineSwap(player, player.querySelectorAll(".player__motion"));
  }
  playerSwap.update(on, on);
}

/** Selektörün ilk öğesi, bellekten; sayfa yeni değiştiyse (bellek henüz boşalmadıysa) belgeden. */
const first = (selector: string): HTMLElement | null => {
  const el = qsaCached(selector)[0];
  return !el || el.isConnected ? (el ?? null) : document.querySelector<HTMLElement>(selector);
};
const put = (el: HTMLElement, name: "height" | "opacity" | "filter" | "transform" | "translate", value: string) => {
  if (el.style[name] !== value) el.style[name] = value;
};
const round = (value: number, steps = 1000) => Math.round(value * steps) / steps;

let insets = { version: -1, start: 40, end: 20 };
function frameInsets() {
  if (insets.version !== layoutVersion()) {
    const root = getComputedStyle(hv2Root());
    insets = {
      version: layoutVersion(),
      start: parseFloat(root.getPropertyValue("--frame-inset-start")) || 40,
      end: parseFloat(root.getPropertyValue("--frame-inset-end")) || 20,
    };
  }
  return insets;
}

/** Kapak yazısı kaydıkça söner. Telefonda blur yok: her karede yazının yeniden çizilmesi demek. */
function driftAway(el: HTMLElement, t: number, vw: number) {
  put(el, "opacity", String(round(1 - t)));
  if (!isLowPower) put(el, "filter", `blur(${round(5 * t)}px)`);
  put(el, "transform", `translateX(${round(vw * t)}vw)`);
}

/**
 * bundle `Zw` — `scene` is passed by the WebGL scroll handler and unused here; `progress` is the page's
 * scroll progress as the scene measures it (kept between calls).
 */
export function updateFrame(_scene?: unknown, progress?: number) {
  if (progress === undefined) progress = lastProgress;
  else lastProgress = progress;
  bindResize();
  // cutTo ve sayfa geçişi bunu scrollTo'nun hemen ardından çağırır: konum canlı okunur (frameScrollY henüz eskidir).
  const y = window.scrollY;
  const vh = window.innerHeight;
  const { start, end } = frameInsets();
  const paintStack = measureProductStack();
  const t = Math.min(1, y / (vh * FRAME_SCROLL_SCREENS));
  const inset = `${(window.innerWidth > 1440 ? start - (start - end) * t : end).toFixed(2)}px`;
  if (inset !== lastInset) {
    lastInset = inset;
    hv2Root().style.setProperty("--frame-inset", inset);
  }
  const logo = first(".header__logo-img");
  if (logo) put(logo, "height", "2.55rem");
  const controls = first(".player__controls-wrapper");
  if (controls) {
    const onHero = (qsaCached('[data-barba="container"]').at(-1) || document).querySelector("[data-orb]") ? 1 - t : 0;
    const atEnd = Math.min(1, Math.max(0, (progress - 0.45) / 0.4));
    playerInView = onHero > 0.5 || atEnd > 0.5;
    setPlayerMotion(controls, playerInView && musicPlaying);
  }
  const heroContent = first("[data-orb].hero--statement .hero__content");
  if (heroContent) {
    // Telefonda yok: kodla geri itilen yazı native kaydırmada titriyor.
    const drift = narrow.matches && !isTouchLayout() && !hv2Root().classList.contains("reduce-motion") ? Math.min(y, vh * 1.5) * HERO_DRIFT : 0;
    put(heroContent, "translate", drift ? `0px ${round(drift, 10)}px` : "");
  }
  paintStack();
  const title = first("[data-orb] .hero__title");
  if (title) driftAway(title, t, -5);
  const location = first("[data-orb] .hero__location");
  if (location) driftAway(location, t, window.innerWidth < 1024 ? -5 : 5);
}

/** bundle `pL` */
export function initPage({ entering = false }: { entering?: boolean } = {}) {
  textObserver.disconnect();
  initReveals();
  initParallax();
  initProductStack();
  initSurfaceLayers();
  initFocusStops();
  initIndustries();
  initAboutFounder();
  initServices();
  initVisuals();
  initBendCopies();
  initFounderPortrait();
  initChromeText();
  setFooterYear();
  if (hv2Root().classList.contains("reduce-motion")) return;
  const vh = window.innerHeight;
  const items = [...document.querySelectorAll<HTMLElement>(REVEAL_TEXT)]
    .filter((el) => !el.closest("header"))
    .map((el) => {
      const rect = el.getBoundingClientRect();
      const onScreen = rect.top < vh && rect.bottom > 0;
      const hidden = onScreen ? entering && !el.matches("h1") : true;
      gsap.killTweensOf(el);
      gsap.set(el, { ...(hidden ? TEXT_HIDDEN : { opacity: 1, y: 0 }), transition: "none" });
      (el as any)._awkShown = !hidden;
      return { element: el, onScreen, hidden };
    });
  let shown = 0;
  items.forEach(({ element, onScreen, hidden }) => {
    if (onScreen) {
      if (hidden) {
        (element as any)._awkShown = true;
        showText(element, 0.45 + Math.min(shown++, 8) * TEXT_STAGGER);
      }
    } else textObserver.observe(element);
  });
}
