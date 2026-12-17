/**
 * boot — bundle L56494–56581 (the entry: module top level + `b7`).
 * Starts every global system in the original order. Loaded once, client-side only, by
 * src/components/RuntimeProvider.tsx through a dynamic import — nothing under src/runtime may be imported
 * statically from a React component, because these modules touch window/document at their top level.
 *
 * Not ported on purpose: AwkServiceWorker (`Db`), AwkBrand (`oy`, the author's console signature),
 * AwkScreenshot (`px`, ?screenshot dev tool), Google Tag Manager.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { hv2Root, resetHv2Root } from "@/components/home-v2/runtime/core/root";
import { gsap, ScrollTrigger } from "@/components/home-v2/runtime/core/lib";
import { onWindowLoad } from "@/components/home-v2/runtime/core/dom";
import { isMobileUA, sceneConfig } from "@/components/home-v2/runtime/core/config";
import { lenis, initScrollBuffers } from "@/components/home-v2/runtime/core/scroll";
import { barba } from "@/components/home-v2/runtime/core/router";
import { initPage } from "@/components/home-v2/runtime/core/page";
import { AwkAudioPlayer } from "@/components/home-v2/runtime/chrome/player";
import { AwkPreloader } from "@/components/home-v2/runtime/intro/loader";
import { markIntroPending } from "@/components/home-v2/runtime/intro/intro";
import { setSceneConfig, initSceneLoading, initScene, onScroll } from "@/components/home-v2/runtime/gl/scene";
import { initSurfaceShaders } from "@/components/home-v2/runtime/gl/surface-shader";
import { AwkAccessibilityWidget } from "@/components/home-v2/runtime/chrome/a11y";
import { AwkShortcuts } from "@/components/home-v2/runtime/chrome/shortcuts";
import { AwkBackToTop } from "@/components/home-v2/runtime/chrome/back-to-top";
import { AwkFooterEmblem } from "@/components/home-v2/runtime/visuals/footer-emblem";
import { AwkWordmark } from "@/components/home-v2/runtime/chrome/wordmark";
import { AwkVolume } from "@/components/home-v2/runtime/chrome/volume";
import { AwkClicker } from "@/components/home-v2/runtime/chrome/clicker";
import { AwkCursor } from "@/components/home-v2/runtime/chrome/cursor";
import { AwkSay } from "@/components/home-v2/runtime/chrome/say";
import { AwkInsights } from "@/components/home-v2/runtime/chrome/insights";
import { initSectionIndicator } from "@/components/home-v2/runtime/chrome/section-indicator";
import { initSectionWhatsapp } from "@/components/home-v2/runtime/chrome/section-whatsapp";
import { initServiceFollow } from "@/components/home-v2/runtime/sections/service-follow";
import { initGlassButtons } from "@/components/home-v2/runtime/chrome/glass-button";
import { initPersona } from "@/components/home-v2/runtime/visuals/persona";
import { initSurfaceContrast, initFollowsLink } from "@/components/home-v2/runtime/chrome/surface-contrast";
import { initTriangleButtons } from "@/components/home-v2/runtime/chrome/triangle-button";
import { initLetterRolls } from "@/components/home-v2/runtime/chrome/letter-roll";
import { initHeaderNav } from "@/components/home-v2/runtime/chrome/header-nav";
import { initCopyEmail } from "@/components/home-v2/runtime/chrome/footer-email";
import { initEventListeners } from "@/components/home-v2/runtime/chrome/events";
import { initScrollLoop } from "@/components/home-v2/runtime/scroll/loop";
import { stopAutoscroll } from "@/components/home-v2/runtime/scroll/autoscroll";
import { createScrollButton } from "@/components/home-v2/runtime/scroll/scroll-button";
import { initNavigation, setAfterEnter } from "@/components/home-v2/runtime/scroll/navigation";
import { initStatementScenes } from "@/components/home-v2/runtime/sections/statement";

// The runtime is not written to start twice in one document: src/components/home-v2/runtime-host.tsx reloads the
// page instead of booting again after a shutdown.
(window as any).__awkRuntime = true;

// ---- module top level of the original entry (runs as soon as the runtime is loaded) ----
setSceneConfig(sceneConfig, isMobileUA);
const audioPlayer = AwkAudioPlayer.getInstance(); // wr
markIntroPending();
const preloader = AwkPreloader.getInstance().init(); // _x
initSceneLoading(preloader);

// --scrollbar-gutter: the width the scrollbar takes from 100vw (bundle `mg`, `b1`).
const probe = document.createElement("div");
probe.style.cssText = "position:absolute;top:0;left:0;width:100vw;height:0;visibility:hidden;pointer-events:none";
const measureGutter = () => {
  if (!probe.isConnected) hv2Root().appendChild(probe);
  const gutter = Math.max(0, Math.round(probe.getBoundingClientRect().width - document.documentElement.clientWidth));
  hv2Root().style.setProperty("--scrollbar-gutter", `${gutter}px`);
};
measureGutter();
new ResizeObserver(measureGutter).observe(document.documentElement);
window.addEventListener("resize", measureGutter);

(window as any).onScroll = onScroll;

const START_WAIT_MS = 100; // v7

/** bundle `b7` */
function start() {
  audioPlayer.init();
  const webgl2 = (() => {
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
      return !!gl;
    } catch {
      return false;
    }
  })();
  if (document.querySelector("canvas.webgl") && webgl2)
    try {
      initScene();
    } catch (error) {
      console.error("3D scene failed to start:", error);
      preloader.hide();
    }
  else if (document.querySelector("canvas.webgl")) {
    document.querySelector<HTMLElement>(".canvas-container")?.style.setProperty("display", "none");
    preloader.hide();
  } else
    onWindowLoad(() => {
      ScrollTrigger.refresh();
      lenis.resize();
    });

  AwkAccessibilityWidget.getInstance().init();
  AwkShortcuts.getInstance().init();
  AwkBackToTop.getInstance().init();
  initScrollLoop();
  initScrollBuffers();
  AwkFooterEmblem.getInstance().init();
  AwkWordmark.getInstance().init();
  initSectionIndicator();
  initSectionWhatsapp();
  initGlassButtons();
  initServiceFollow();
  initPersona();
  initSurfaceContrast();
  initSurfaceShaders();
  initFollowsLink();
  initTriangleButtons();
  initLetterRolls();
  initHeaderNav();
  initCopyEmail();
  AwkVolume.getInstance().init();
  initPage();
  initStatementScenes();
  (window as any).awkScrollButton = createScrollButton(isMobileUA, lenis);
  barba.hooks.beforeLeave(() => stopAutoscroll(true));
  AwkClicker.getInstance().init();
  AwkCursor.getInstance().init();
  AwkSay.getInstance().init();
  AwkInsights.getInstance().init();
  initEventListeners();
  initNavigation();
  setAfterEnter(() => {
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    initStatementScenes();
    initLetterRolls();
    initTriangleButtons();
    if (typeof (window as any).onScroll === "function") (window as any).onScroll();
    requestAnimationFrame(() => (lenis as any).emit("scroll"));
  });
  // Çerez bildirimi yok: sitede onay gerektiren çerez kullanılmıyor (bkz. çerez politikası).
}

let booted = false;
let stopped = false;

/** bundle `_7(b7)` on DOMContentLoaded — here: called by RuntimeProvider once the document is hydrated. */
export function boot() {
  if (booted) return;
  booted = true;
  let ran = false;
  const once = () => {
    if (ran || stopped) return;
    ran = true;
    start();
  };
  requestAnimationFrame(() => setTimeout(once, 0));
  setTimeout(once, START_WAIT_MS);
}

/**
 * Not in the draft: tears down what the modules above keep at module level, for navigating away from /v2.
 * Everything that registers on window/document/timers/observers/WebGL/audio is undone by runtime-tracker.ts
 * (installed before this module is imported); this removes the rest: the Lenis instance (which owns window
 * listeners and a gsap ticker callback), ScrollTrigger, gsap's global timeline and the globals the runtime sets.
 */
export function shutdown() {
  stopped = true;
  try {
    (lenis as any).destroy();
  } catch (error) {
    console.error("[home-v2] lenis destroy failed:", error);
  }
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  gsap.globalTimeline.clear();
  probe.remove();
  const w = window as any;
  delete w.__awkRuntime;
  delete w.onScroll;
  delete w.awkScrollButton;
  delete w.lenis;
  resetHv2Root();
}
