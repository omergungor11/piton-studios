// @ts-nocheck
/**
 * visuals/product/showcase — Piton: the "showcase" visual (canvas[data-visual="showcase"][data-scene]).
 *
 * Replaces the concept's head / signals / manuscript visuals with real project screens: phones and browser windows (drawn frames with Piton project screenshots) floating on the brand's colour, leaning toward the
 * pointer. Drawn into a 2D canvas each frame and shown through the same triangle "screen" (product/screen.ts) as the
 * visuals it replaces, so the reveal and the scroll choreography stay as they were.
 *
 * Scenes (data-scene): nexos, ambalaj, velair — each a browser window (desktop screenshot) + a phone (mobile screenshot).
 */
import { VISUAL_DPR_CAP } from "./lighting";
import { getDeviceTilt } from "@/components/home-v2/runtime/gl/scene";

const K = "/v2/images/piton";
// Piton: each project shows its real screenshots, a browser window (desktop) and a phone (mobile).
const SCENES = {
  nexos: {
    bg: ["#0a0a0a", "#1c1012"],
    grid: "rgba(196,32,47,0.12)",
    accent: "#c4202f",
    phones: [
      { src: `${K}/nexos-investment-desktop.webp`, desk: true, wide: true },
      { src: `${K}/nexos-investment-mobile.webp` },
    ],
    ink: "rgba(250,250,250,0.72)",
  },
  ambalaj: {
    bg: ["#f3eee6", "#e7dfd2"],
    grid: "rgba(183,23,39,0.10)",
    accent: "#b71727",
    phones: [
      { src: `${K}/ambalaj-cini-mobile.webp` },
      { src: `${K}/ambalaj-cini-desktop.webp`, desk: true, wide: true },
    ],
    ink: "rgba(18,18,18,0.6)",
    light: true,
  },
  velair: {
    bg: ["#0a0a0a", "#16161c"],
    grid: "rgba(255,255,255,0.07)",
    accent: "#f2efe9",
    phones: [
      { src: `${K}/velair-experience-desktop.webp`, desk: true, wide: true },
      { src: `${K}/velair-experience-mobile.webp` },
    ],
    ink: "rgba(250,250,250,0.72)",
  },
};
SCENES.studio = SCENES.nexos;

const cache = new Map();
function image(src) {
  let entry = cache.get(src);
  if (!entry) {
    const img = new Image();
    img.decoding = "async";
    entry = { img, ok: false, failed: false };
    entry.promise = new Promise((resolve) => {
      img.onload = () => ((entry.ok = true), resolve());
      img.onerror = () => ((entry.failed = true), resolve());
    });
    img.src = src;
    cache.set(src, entry);
  }
  return entry;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Draws `img` to cover the box (top-aligned: app screens keep their status bar). */
function cover(ctx, img, x, y, w, h) {
  const s = Math.max(w / img.naturalWidth, h / img.naturalHeight),
    dw = img.naturalWidth * s,
    dh = img.naturalHeight * s;
  ctx.drawImage(img, x + (w - dw) / 2, y, dw, dh);
}

function drawPhone(ctx, phone, x, y, w, h, t, scene) {
  const desk = !!phone.desk,
    bezel = desk ? Math.max(3, h * 0.03) : Math.max(3, w * 0.035),
    r = desk ? h * 0.05 : w * 0.15;
  // shadow
  ctx.save();
  ctx.shadowColor = scene.light ? "rgba(60,40,10,0.28)" : "rgba(0,0,0,0.45)";
  ctx.shadowBlur = w * 0.22;
  ctx.shadowOffsetY = w * 0.08;
  ctx.fillStyle = "#0a0a0c";
  roundRect(ctx, x, y, w, h, r);
  ctx.fill();
  ctx.restore();
  // screen
  const sx = x + bezel,
    sy = y + bezel,
    sw = w - bezel * 2,
    sh = h - bezel * 2;
  ctx.save();
  roundRect(ctx, sx, sy, sw, sh, r - bezel * 0.8);
  ctx.clip();
  ctx.fillStyle = "#111";
  ctx.fillRect(sx, sy, sw, sh);
  const main = image(phone.src);
  if (phone.develop && phone.from) {
    // The try-on developing: the input photo, the result revealed under a scan line that loops.
    const from = image(phone.from),
      cycle = 5.5,
      k = (t % cycle) / cycle,
      p = Math.min(1, Math.max(0, (k - 0.12) / 0.6)),
      eased = p * p * (3 - 2 * p),
      line = sy + sh * eased;
    from.ok && cover(ctx, from.img, sx, sy, sw, sh);
    if (main.ok) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(sx, sy, sw, line - sy);
      ctx.clip();
      cover(ctx, main.img, sx, sy, sw, sh);
      ctx.restore();
    }
    if (p > 0 && p < 1) {
      const g = ctx.createLinearGradient(0, line - sh * 0.08, 0, line);
      g.addColorStop(0, "rgba(0,121,255,0)");
      g.addColorStop(1, "rgba(0,121,255,0.45)");
      ctx.fillStyle = g;
      ctx.fillRect(sx, line - sh * 0.08, sw, sh * 0.08);
      ctx.fillStyle = "#4da3ff";
      ctx.fillRect(sx, line - 1, sw, 2);
    }
  } else if (main.ok) cover(ctx, main.img, sx, sy, sw, sh);
  // glass
  const glass = ctx.createLinearGradient(sx, sy, sx + sw, sy + sh);
  glass.addColorStop(0, "rgba(255,255,255,0.10)");
  glass.addColorStop(0.45, "rgba(255,255,255,0)");
  ctx.fillStyle = glass;
  ctx.fillRect(sx, sy, sw, sh);
  ctx.restore();
  // island
  if (!desk) {
    ctx.fillStyle = "#0a0a0c";
    roundRect(ctx, x + w * 0.38, sy + h * 0.012, w * 0.24, h * 0.022, h * 0.011);
    ctx.fill();
  }
}

function drawScene(ctx, w, h, st, t, pointer) {
  const scene = st.scene;
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, scene.bg[0]);
  bg.addColorStop(1, scene.bg[1]);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  // blueprint grid, drifting a little with the pointer
  const cell = Math.max(28, Math.min(w, h) / 9),
    ox = (st.px * 10 - st.gx * 14) % cell,
    oy = (st.py * 10 - st.gy * 14) % cell;
  ctx.strokeStyle = scene.grid;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = ox; x < w; x += cell) (ctx.moveTo(Math.round(x) + 0.5, 0), ctx.lineTo(Math.round(x) + 0.5, h));
  for (let y = oy; y < h; y += cell) (ctx.moveTo(0, Math.round(y) + 0.5), ctx.lineTo(w, Math.round(y) + 0.5));
  ctx.stroke();
  // devices: phones keep 1:2.17, desktop windows 16:9 and shorter
  const wide = w / h > 1.25;
  const items = scene.phones.filter((p) => wide || !p.wide);
  const n = items.length;
  let ph = h * 0.78;
  const widthOf = (p, ph) => (p.desk ? ph * 0.62 * 1.78 : ph / 2.17);
  const gapUnit = 0.1;
  const total = () => items.reduce((a, p) => a + widthOf(p, ph), 0) + (n - 1) * ph * gapUnit;
  if (total() > w * 0.9) ph *= (w * 0.9) / total();
  const gap = ph * gapUnit;
  let x = (w - total()) / 2;
  for (let i = 0; i < n; i++) {
    const phone = items[i],
      pw = widthOf(phone, ph),
      dh = phone.desk ? ph * 0.62 : ph,
      depth = 0.6 + (i % 3) * 0.25,
      fy = Math.sin(t * 0.7 + i * 1.3) * ph * 0.012,
      // gyro (telefon eğimi): her cihaz kendi derinliğinde, biri diğerinden daha çok kayar
      y = (h - dh) / 2 - h * 0.015 + fy - st.py * h * 0.02 * depth - st.gy * h * 0.035 * depth,
      px = x - st.px * w * 0.012 * depth - st.gx * w * 0.03 * depth;
    drawPhone(ctx, phone, px, y, pw, dh, t + i * 1.7, scene);
    x += pw + gap;
  }
}

/** A showcase visual drawn into canvas `s`, its scene from the page's canvas `t` (data-scene). */
export function createShowcaseVisual(s, t = s) {
  const ctx = s.getContext("2d"),
    scene = SCENES[t.dataset.scene] || SCENES.studio,
    st = { scene, px: 0, py: 0, gx: 0, gy: 0, tilt: 0 },
    panel = t.closest(".product-panel"),
    entries = scene.phones.flatMap((p) => [p.src, p.from].filter(Boolean)).map(image);
  const visual = {
    ready: entries.every((e) => e.ok || e.failed),
    resize(w, h) {
      const dpr = Math.min(window.devicePixelRatio || 1, VISUAL_DPR_CAP);
      ((s.width = Math.max(1, Math.round(w * dpr))), (s.height = Math.max(1, Math.round(h * dpr))), ctx.setTransform(dpr, 0, 0, dpr, 0, 0));
    },
    render(time, pointer, w, h, dt) {
      // the pointer's lean, eased (−1…1 around the middle)
      const tx = pointer ? pointer.x / w - 0.5 : Math.sin(time * 0.25) * 0.15,
        ty = pointer ? pointer.y / h - 0.5 : Math.cos(time * 0.2) * 0.1,
        k = 1 - Math.exp(-(dt || 0.016) * 4);
      ((st.px += (tx * 2 - st.px) * k), (st.py += (ty * 2 - st.py) * k));
      // gyro: sahnenin kendi yumuşatması üstüne hafif bir takip daha (-1…1; sensör yoksa hep 0, masaüstü değişmez)
      const tilt = getDeviceTilt(),
        gk = 1 - Math.exp(-(dt || 0.016) * 8);
      ((st.gx += (tilt.x - st.gx) * gk), (st.gy += (tilt.y - st.gy) * gk));
      // kartın kendisi de çok hafif eğilir (CSS: piton.css, yalnız dokunmatikte kullanılır)
      if (panel && Math.abs(st.gx) + Math.abs(st.gy) + st.tilt > 0.002) {
        st.tilt = Math.abs(st.gx) + Math.abs(st.gy) < 0.002 ? 0 : 1;
        panel.style.setProperty("--tilt-x", st.gx.toFixed(3));
        panel.style.setProperty("--tilt-y", st.gy.toFixed(3));
      }
      drawScene(ctx, w, h, st, time, pointer);
    },
  };
  Promise.all(entries.map((e) => e.promise)).then(() => (visual.ready = true));
  return visual;
}
