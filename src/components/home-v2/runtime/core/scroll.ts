/**
 * core/scroll — bundle L43843–43977.
 * The one Lenis instance (bundle `Mn`, also `window.lenis`), driven by gsap's ticker and feeding ScrollTrigger,
 * and the "scroll buffer / scroll tail": a section that follows a `[data-scroll-buffer]` section is held back by
 * a transform that eases out as it arrives, so every position that reads an element's place must subtract
 * `scrollShiftOf(el)`.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { isTouchLayout } from "@/components/home-v2/runtime/core/config";
import { hv2Root } from "@/components/home-v2/runtime/core/root";
import { gsap, ScrollTrigger, Lenis } from "@/components/home-v2/runtime/core/lib";
import { layoutVersion, qsaCached } from "@/components/home-v2/runtime/core/dom";

const WHEEL_CLAMP = 100; // _m
const DURATION = 1.2; // WH
const easing = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)); // qH
const GUARD_GAP_MS = 300; // XH
const GUARD_STOP_MS = 500; // AP
const GUARD_MAX_MS = 6e3; // YH
const GUARD_KICK = 1.5; // $H

type WheelGuard = { since: number; last: number; delta: number; stopped: number };
let guard: WheelGuard | null = null; // Er

/**
 * bundle `RP` — swallow the rest of the wheel gesture that is under way (its inertia), e.g. after a loop jump:
 * wheel events are dropped until the gesture pauses, a clearly new push arrives, or 6 s pass.
 */
export function guardWheel(stoppedFor = 0) {
  const now = performance.now();
  guard = { since: now, last: now, delta: Infinity, stopped: stoppedFor ? now + stoppedFor - GUARD_STOP_MS : 0 };
}

/** bundle `KH` */
function swallowWheel(event: Event) {
  if (!guard || event.type !== "wheel") return false;
  const now = performance.now();
  const delta = Math.abs((event as WheelEvent).deltaY);
  const justStopped = now - guard.stopped < GUARD_STOP_MS;
  const paused = now - guard.last > GUARD_GAP_MS;
  const kicked = delta > guard.delta * GUARD_KICK + 4;
  if ((!justStopped && (paused || kicked)) || now - guard.since > GUARD_MAX_MS) {
    guard = null;
    return false;
  }
  guard.last = now;
  guard.delta = delta;
  return true;
}

/** bundle `Mn` */
export const lenis = new Lenis({
  duration: DURATION,
  easing,
  syncTouch: false,
  // The site handles reduced motion itself (html.reduce-motion, the accessibility panel).
  ...({ respectReducedMotion: false } as object),
  virtualScroll: (data: any) => {
    const { event } = data;
    if (swallowWheel(event)) {
      if (event.cancelable) event.preventDefault();
      return false;
    }
    if (event.type === "wheel") {
      data.deltaX = Math.max(-WHEEL_CLAMP, Math.min(WHEEL_CLAMP, data.deltaX));
      data.deltaY = Math.max(-WHEEL_CLAMP, Math.min(WHEEL_CLAMP, data.deltaY));
    }
    return true;
  },
});

ScrollTrigger.config({ ignoreMobileResize: true });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time: number) => {
  if (guard && lenis.isStopped) guard.stopped = performance.now();
  lenis.raf(time * 1e3);
});
(window as any).lenis = lenis;

const BUFFER_MIN_WIDTH = 900; // CP
const BUFFER_LEAD = 0.6; // Hw
const BUFFER_SPAN = 1 + BUFFER_LEAD; // tg
const NARROW_SHARE = 0.7; // jH
const NARROW_SPAN = 1; // bE
const TAIL_SPAN = 0.6; // JH
let started = false; // yE
let frame = 0; // nf

type TailSize = { version: number; pad: number; height: number; tail: number };
type Buffered = HTMLElement & {
  _awkBufferStart?: number;
  _awkBuffer?: number;
  _awkTail?: number;
  _awkTailSize?: TailSize;
  _awkRevealHold?: number;
  _awkRevealStay?: number;
};

/** Dar ekranda kaymayı CSS'in view() zaman çizgisi yapar; desteklemeyen tarayıcıda ve geniş ekranda okunacak bir şey yok. */
const VIEW_TIMELINE = !!CSS.supports?.("animation-timeline: view()");

let tailVersion = 0;
const tailsWatched = new WeakSet<Element>();
const tailObserver = new ResizeObserver(() => {
  tailVersion++;
  schedule();
});

/** Bölüm kuyruğunun ölçüleri; boyut değişene kadar saklanır. */
function tailSize(el: Buffered, parent: HTMLElement): TailSize {
  const version = layoutVersion() + tailVersion;
  if (el._awkTailSize?.version === version) return el._awkTailSize;
  for (const watched of [parent, el, ...el.children])
    if (!tailsWatched.has(watched)) {
      tailsWatched.add(watched);
      tailObserver.observe(watched);
    }
  const pad = parseFloat(getComputedStyle(parent).paddingBottom) || 0;
  const height = el.offsetHeight;
  const last = el.lastElementChild as HTMLElement | null;
  // offsetTop dönüşümlerden etkilenmez: açılış animasyonu sürerken ölçülen değer sonradan yanlış kalmasın.
  const bottom = !last
    ? height
    : last.offsetParent === el
      ? last.offsetTop + last.offsetHeight
      : last.getBoundingClientRect().bottom - el.getBoundingClientRect().top;
  const tail = Math.max(0, (parseFloat(el.dataset.scrollTail || "") || 0) * (height - bottom + pad));
  return (el._awkTailSize = { version, pad, height, tail });
}

/** bundle `PP` */
export function updateScrollBuffers() {
  if (frame) {
    cancelAnimationFrame(frame);
    frame = 0;
  }
  const wide = window.innerWidth >= BUFFER_MIN_WIDTH && !isTouchLayout() && !hv2Root().classList.contains("reduce-motion");
  const vh = window.innerHeight;
  // Bu çağrı Lenis'in az önce yaptığı kaydırmanın içinde çalışır: konum canlı okunur, rect'lerle aynı okuma turunda.
  const y = wide ? window.scrollY : 0;
  const writes: Array<() => void> = [];
  const pending = new Map<Buffered, number>();
  qsaCached<Buffered>("[data-scroll-buffer]").forEach((section) => {
    const next = section.nextElementSibling as Buffered | null;
    if (!next) return;
    if (!next.hasAttribute("data-scroll-buffered"))
      writes.push(() => {
        next.style.setProperty("--scroll-buffer", String(parseFloat(section.dataset.scrollBuffer || "") || 0));
        next.setAttribute("data-scroll-buffered", "");
      });
    let shift = 0;
    if (wide && !section.hasAttribute("data-scroll-buffer-narrow")) {
      const size = (parseFloat(section.dataset.scrollBuffer || "") || 0) * vh;
      // Bölümün kendisi de bu turda kaydırılacaksa rect'i henüz eski kaymayı taşır; farkı ekle.
      const moved = (pending.get(section) ?? section._awkBuffer ?? 0) - (section._awkBuffer || 0);
      const start = y + section.getBoundingClientRect().bottom + moved - vh - BUFFER_LEAD * vh;
      const fresh = Math.min(1, Math.max(0, (y - start) / (BUFFER_SPAN * vh)));
      const kept = section._awkBufferStart === undefined ? -1 : (y - section._awkBufferStart) / (BUFFER_SPAN * vh);
      if (fresh <= 0 || fresh >= 1 || kept < 0 || kept > 1 || Math.abs(kept - fresh) > 0.25) section._awkBufferStart = start;
      const p = Math.min(1, Math.max(0, (y - (section._awkBufferStart as number)) / (BUFFER_SPAN * vh)));
      shift = size * (1 - p * p * (3 - 2 * p));
    }
    if (Math.abs(shift - (next._awkBuffer || 0)) < 0.25 && (shift !== 0 || !next._awkBuffer)) return;
    pending.set(next, shift);
    writes.push(() => {
      next._awkBuffer = shift;
      next.style.transform = shift ? `translate3d(0, ${shift.toFixed(2)}px, 0)` : "";
    });
  });
  qsaCached<Buffered>("[data-scroll-tail]").forEach((el) => {
    const parent = el.parentElement as Buffered | null;
    if (!parent) return;
    const { pad, height, tail } = tailSize(el, parent);
    const tailPx = `${tail.toFixed(1)}px`;
    if (el.style.getPropertyValue("--scroll-tail") !== tailPx) writes.push(() => el.style.setProperty("--scroll-tail", tailPx));
    let shift = 0;
    if (wide) {
      const moved = (pending.get(parent) ?? parent._awkBuffer ?? 0) - (parent._awkBuffer || 0);
      const room = parent.getBoundingClientRect().bottom + moved - pad - height;
      const p = Math.min(1, Math.max(0, -room / (TAIL_SPAN * vh)));
      shift = tail * p * p * (3 - 2 * p);
    }
    if (Math.abs(shift - (el._awkTail || 0)) < 0.25 && (shift !== 0 || !el._awkTail)) return;
    writes.push(() => {
      el._awkTail = shift;
      el.style.translate = shift ? `0 ${shift.toFixed(2)}px` : "";
    });
  });
  writes.forEach((write) => write());
}

/** bundle `rb` */
const schedule = () => {
  if (!frame) frame = requestAnimationFrame(updateScrollBuffers);
};

/** bundle `hl` — how far the element is currently shifted down by scroll buffers / reveal holds (px). */
export function scrollShiftOf(element: Element | null): number {
  let shift = 0;
  const animated = VIEW_TIMELINE && !isTouchLayout() && window.innerWidth < BUFFER_MIN_WIDTH && !hv2Root().classList.contains("reduce-motion");
  for (let el = element as Buffered | null; el; el = el.parentElement as Buffered | null) {
    if (el._awkRevealHold) shift += el._awkRevealHold;
    if (el._awkRevealStay) {
      // Telefonda sticky bekleme: bölümün varış yeri açılmanın sonu; içindekiler için kalan bekleme kadar aşağısı.
      const pin = el.querySelector(":scope > .about__pin");
      const pad = parseFloat(getComputedStyle(el).paddingBottom) || 0;
      const left = pin ? el.getBoundingClientRect().bottom - pad - pin.getBoundingClientRect().bottom : 0;
      shift -= el === element ? el._awkRevealStay : Math.min(el._awkRevealStay, Math.max(0, left));
    }
    if (el._awkBuffer) shift += el._awkBuffer;
    else if (animated && el.hasAttribute("data-scroll-buffered")) shift += parseFloat(getComputedStyle(el).translate.split(" ")[1]) || 0;
  }
  return shift;
}

/** bundle `ZH` — a function giving the element's buffer shift at any scroll position. */
export function scrollShiftAt(element: Element | null): (scrollY: number) => number {
  const vh = window.innerHeight;
  const reduced = isTouchLayout() || hv2Root().classList.contains("reduce-motion");
  const smooth = (p: number) => p * p * (3 - 2 * p);
  const parts: Array<(y: number) => number> = [];
  for (let el = element as Buffered | null; el; el = el.parentElement as Buffered | null) {
    if (!el.hasAttribute("data-scroll-buffered") || reduced) continue;
    const prev = el.previousElementSibling as Buffered | null;
    if (!prev?.hasAttribute("data-scroll-buffer")) continue;
    const size = (parseFloat(prev.dataset.scrollBuffer || "") || 0) * vh;
    if (window.innerWidth >= BUFFER_MIN_WIDTH) {
      if (prev.hasAttribute("data-scroll-buffer-narrow")) continue;
      const start = prev._awkBufferStart ?? window.scrollY + prev.getBoundingClientRect().bottom - vh - BUFFER_LEAD * vh;
      parts.push((y) => size * (1 - smooth(Math.min(1, Math.max(0, (y - start) / (BUFFER_SPAN * vh))))));
    } else if (VIEW_TIMELINE) {
      const top = el.getBoundingClientRect().top - scrollShiftOf(el) + window.scrollY;
      const span = (1 + NARROW_SPAN) * vh;
      parts.push((y) => NARROW_SHARE * size * (1 - smooth(Math.min(1, Math.max(0, (vh * (1 + NARROW_SPAN) - (top - y)) / span)))));
    }
  }
  return (y) => parts.reduce((sum, part) => sum + part(y), 0);
}

/** bundle `QH` */
export function initScrollBuffers() {
  if (!started) {
    started = true;
    lenis.on("scroll", updateScrollBuffers);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
  }
  schedule();
}
