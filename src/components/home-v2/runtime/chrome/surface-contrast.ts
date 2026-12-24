// @ts-nocheck
/**
 * chrome/surfaceContrast — frame colours over light/dark surfaces, data-follows-link
 * Unit: header-frame · Port of reference/assets/script.pretty.js L56358–56455.
 */
/* eslint-disable */
import { hv2Root } from "@/components/home-v2/runtime/core/root";
import { onDomAdded, qsaCached, scheduleFrameJob } from "@/components/home-v2/runtime/core/dom";
import { LENS_BEND } from "@/components/home-v2/runtime/gl/lens";
import { TRIANGLE_REVEAL_EDGE_PX } from "@/components/home-v2/runtime/gl/surface-shader";

const TOP_PROBE_PX = 40; // bundle `a7`
const BOTTOM_PROBE_PX = 35; // bundle `l7`
const REVEAL_MARGIN_PX = 25; // bundle `c7`
let cursorY: any = null; // bundle `Ld`
let cursorX: any = null; // bundle `vI`
const DARK_ISLAND = "[data-surface-dark], .awk-sheet"; // bundle `u7`
let overDark = false; // bundle `_I`
const LIGHT_ISLAND = "[data-surface-light]"; // bundle `h7`
let overLight = false; // bundle `bI`

/** bundle `d7` */
const hits = (rects, y) => rects.some((r) => r.top <= y && r.bottom >= y);
const SIDE_INSET_PX = 100; // bundle `IA`
const EDGE_SHARE = 0.3; // bundle `f7`

/** bundle `z0` — is the point inside the orb-revealed part of a white surface */
function revealed(surface, y, x = null) {
  const reveal = surface._awkOrbReveal;
  if (!reveal) return true;
  if (x === null) return revealed(surface, y, SIDE_INSET_PX) && revealed(surface, y, window.innerWidth - SIDE_INSET_PX);
  const w = window.innerWidth;
  const h = window.innerHeight;
  const smooth = (a, b, v) => {
    const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  const nx = x / w - 0.5;
  const ny = y / h - 0.5;
  const bend = Math.max(smooth(0.12, 0.5, Math.abs(nx)), smooth(0.3, 0.5, Math.abs(ny)) * 0.35);
  const k = 1 - LENS_BEND * bend * bend * (reveal.lens ?? 0);
  const dx = (x - reveal.x) * k;
  const dy = (y - (h - reveal.y)) * k;
  return Math.hypot(dx, dy) < reveal.reach - REVEAL_MARGIN_PX - TRIANGLE_REVEAL_EDGE_PX * EDGE_SHARE;
}

/** bundle `p7`, okuma yarısı */
function measure() {
  const surfaces = qsaCached(".surface-white");
  const rects = surfaces.map((el) => el.getBoundingClientRect());
  const isLight = (y, x = null) => {
    let found = -1;
    rects.forEach((r, i) => {
      if (r.top <= y && r.bottom >= y && (x === null || (r.left <= x && r.right >= x))) found = i;
    });
    return found < 0 || !revealed(surfaces[found], y, x)
      ? false
      : !hits([...surfaces[found].querySelectorAll("[data-surface-dark]")].map((el) => el.getBoundingClientRect()), y);
  };
  const owners = qsaCached("[data-surface-own]");
  const own = owners.map((el) => {
    const r = el.getBoundingClientRect();
    if (!r.width && !r.height) return null;
    return isLight(r.top + r.height / 2, r.left + r.width / 2) ? "light" : "dark";
  });
  const top = isLight(TOP_PROBE_PX);
  const bottom = isLight(window.innerHeight - BOTTOM_PROBE_PX);
  const cursor =
    cursorY !== null && (overLight || (!overDark && rects.some((r, i) => r.top <= cursorY && r.bottom >= cursorY && revealed(surfaces[i], cursorY, cursorX))));
  return () => {
    own.forEach((value, i) => {
      if (value && owners[i].dataset.surface !== value) owners[i].dataset.surface = value;
    });
    const cls = hv2Root().classList;
    cls.toggle("surface-top-light", top);
    cls.toggle("surface-bottom-light", bottom);
    cls.toggle("surface-cursor-light", cursor);
  };
}

/** bundle `dd` */
function schedule() {
  scheduleFrameJob(measure);
}

let wired = false; // bundle `kA`
/** bundle `m7` (L56424) */
export function initSurfaceContrast() {
  if (wired) return;
  wired = true;
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  window.addEventListener(
    "mousemove",
    (event) => {
      cursorY = event.clientY;
      cursorX = event.clientX;
      overDark = !!(event.target as any).closest?.(DARK_ISLAND);
      overLight = !!(event.target as any).closest?.(LIGHT_ISLAND);
      schedule();
    },
    { passive: true },
  );
  onDomAdded(schedule);
  schedule();
}

let followsWired = false; // bundle `DA`
/** bundle `g7` (L56445) */
export function initFollowsLink() {
  if (followsWired) return;
  followsWired = true;
  document.addEventListener("click", (event) => {
    const el = (event.target as any).closest?.("[data-follows-link]");
    if (!el || event.defaultPrevented || event.button !== 0) return;
    const target = document.getElementById(el.dataset.followsLink);
    if (!target || target === el || target.contains(el)) return;
    event.preventDefault();
    target.click();
  });
}
