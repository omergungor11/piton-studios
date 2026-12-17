// Logo arayışı, 3. tur: piton ailesinin işçiliği.
// Baş artık gövdenin devamı: boyun incelir, baş badem gibi şişer, burun yuvarlanır. Göz negatif boşluk.
// Aynı merkez çizgisi + kalınlık profili hem düz SVG'yi hem 3B tüpü verir (viewer.js).
import { bezier, resample, taperRing } from "./marks.js";

const smooth = (t) => t * t * (3 - 2 * t);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const arcLen = (pts) => pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1], (p[2] || 0) - (pts[i - 1][2] || 0)) : 0), 0);

// Yılan kalınlık profili, mutlak uzunlukla (kuyruktan s birim): kuyruk incelmesi, dolgun orta, boyun, baş, burun
function snakeProfile(L, o) {
  const { body, swell = 0.08, tail = 34, tip = 1.6, head = 15, neck = 0.74, nose = 0.5 } = o;
  const hl = head * 1.42; // baş uzunluğu
  return (t) => {
    const s = t * L;
    if (s > L - hl) { // baş: boyundan en geniş yere, sonra buruna yuvarlanır
      const v = (s - (L - hl)) / hl;
      if (v < 0.38) return body * neck + (head - body * neck) * smooth(v / 0.38);
      const u = (v - 0.38) / 0.62;
      return head * (nose + (1 - nose) * Math.sqrt(clamp(1 - u * u)));
    }
    const neckStart = L - hl * 2.1;
    let w = body * (1 + swell * Math.sin(Math.PI * clamp(s / neckStart)));
    if (s < tail) w = tip + (w - tip) * Math.pow(smooth(s / tail), 0.85);
    if (s > neckStart) w = w + (body * neck - w) * smooth((s - neckStart) / (L - hl - neckStart));
    return w;
  };
}

// Göz: başın ortasında, bir yana kaymış küçük boşluk
function eyeOf(pts, L, o) {
  const hl = o.head * 1.42, sEye = L - hl * 0.42;
  let acc = 0, i = 1;
  for (; i < pts.length; i++) { acc += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (acc >= sEye) break; }
  const a = pts[i - 1], b = pts[Math.min(i + 1, pts.length - 1)], m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const nx = -(b[1] - a[1]) / m, ny = (b[0] - a[0]) / m, side = o.eyeSide ?? 1;
  return { x: pts[i][0] + nx * o.head * 0.2 * side, y: pts[i][1] + ny * o.head * 0.2 * side, r: o.head * 0.105 };
}
const circ = (c) => `M${(c.x - c.r).toFixed(2)} ${c.y.toFixed(2)}a${c.r} ${c.r} 0 1 0 ${(2 * c.r).toFixed(2)} 0a${c.r} ${c.r} 0 1 0 ${(-2 * c.r).toFixed(2)} 0Z`;

// Üçgen ağ çizgileri (üç yönde paralel çizgi), maskede oyulur → kenarları temiz pullar
function latticeLines(s = 6.4, box = [-20, -20, 140, 140]) {
  const [x0, y0, x1, y1] = box, h = (s * Math.sqrt(3)) / 2; let d = "";
  for (let y = y0; y <= y1; y += h) d += `M${x0} ${y.toFixed(2)}H${x1}`;
  const k = Math.tan(Math.PI / 3), span = (y1 - y0) / k;
  for (let x = x0 - span; x <= x1 + span; x += s) {
    d += `M${x.toFixed(2)} ${y1}L${(x + span).toFixed(2)} ${y0}`;
    d += `M${x.toFixed(2)} ${y0}L${(x + span).toFixed(2)} ${y1}`;
  }
  return d;
}

function makeSnake(id, line, o) {
  const L = arcLen(line), w = snakeProfile(L, o), body = taperRing(line, w).d, eye = eyeOf(line, L, o);
  const flat = () => `<path d="${body}" fill="currentColor"/>`;
  const withEye = () => `<path d="${body}${circ(eye)}" fill="currentColor" fill-rule="evenodd"/>`;
  const scaled = (s = 6.4, g = 0.9) => () =>
    `<defs><mask id="S_${id}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="140" height="140"><rect x="-20" y="-20" width="140" height="140" fill="#fff"/>` +
    `<path d="${latticeLines(s)}" stroke="#000" stroke-width="${g}" fill="none"/><path d="${circ({ ...eye, r: eye.r + g })}" fill="#000"/></mask></defs>` +
    `<path d="${body}" fill="currentColor" mask="url(#S_${id})"/>` + `<path d="${circ(eye)}" fill="none"/>`;
  return { L, w, eye, flat, withEye, scaled, tube: { pts: line, w, eye: [eye.x, eye.y, eye.r] } };
}

/* ───────── P1 · p-piton ───────── */
// Kuyruk sapın dibinde, gövde yukarı çıkar, göbeği saat yönünde çizer; göbeğin alt çizgisi başla biter, burun sapa bir nefes kala durur.
const pLine = bezier([[29, 96], [[29, 80], [29, 58], [29, 40]], [[29, 23], [42, 13], [57, 13]], [[74, 13], [85, 26], [85, 40]],
  [[85, 55], [74, 65.5], [60, 66]], [[53, 66.2], [47, 66], [42, 66]]], 420);
const p1 = makeSnake("P1a", pLine, { body: 12, swell: 0.1, tail: 40, tip: 2.2, head: 13.2, eyeSide: -1 });

const pLineH = bezier([[30, 92], [[30, 78], [30, 58], [30, 41]], [[30, 21], [43, 11], [58, 11]], [[76, 11], [87, 25], [87, 41]],
  [[87, 57], [76, 68.5], [62, 69]], [[55, 69.2], [50, 69], [46.5, 69]]], 420);
const p1h = makeSnake("P1b", pLineH, { body: 17, swell: 0.06, tail: 30, tip: 3.4, head: 17, neck: 0.78, eyeSide: 1 });
const p1s = makeSnake("P1c", pLine, { body: 12, swell: 0.1, tail: 40, tip: 2.2, head: 13.2, eyeSide: 1 });

/* ───────── P2 · Kangal ───────── */
const spiral = (turns, a, b, rot, n = 420) => resample(Array.from({ length: 900 }, (_, i) => {
  const th = (i / 899) * Math.PI * 2 * turns, r = a + b * th; return [50 + r * Math.cos(th + rot), 50 + r * Math.sin(th + rot), 0];
}), n);
// İç uç (kuyruk) ortada; dış uç (baş) kangaldan hafifçe ayrılıp yukarı-sağa bakar
const cBase = spiral(2.08, 3.2, 2.62, -0.9);
const cLine = (() => {
  const last = cBase[cBase.length - 1], prev = cBase[cBase.length - 8];
  const ux = last[0] - prev[0], uy = last[1] - prev[1], m = Math.hypot(ux, uy);
  const ext = bezier([[last[0], last[1]], [[last[0] + (ux / m) * 6, last[1] + (uy / m) * 6], [last[0] + (ux / m) * 10 + 2, last[1] + (uy / m) * 10 - 3], [last[0] + (ux / m) * 13 + 4, last[1] + (uy / m) * 13 - 6]]], 40);
  return resample([...cBase, ...ext.slice(1)], 440);
})();
const p2 = makeSnake("P2a", cLine, { body: 11, swell: 0.05, tail: 70, tip: 1.6, head: 14, eyeSide: 1 });
const p2s = makeSnake("P2c", cLine, { body: 11, swell: 0.05, tail: 70, tip: 1.6, head: 14, eyeSide: 1 });

// Kangal p: kuyruk sapın dibinde, gövde yukarı çıkıp göbekte içe doğru kangal olur, baş merkezde dinlenir
const kp = (() => {
  const stem = bezier([[30, 96], [[30, 80], [30, 62], [30, 44]], [[30, 26], [41, 15], [56, 15]]], 160);
  const cx = 56, cy = 40, R0 = 25;
  const coil = Array.from({ length: 500 }, (_, i) => {
    const th = (i / 499) * Math.PI * 2 * 1.18, r = R0 - 7.4 * (th / (Math.PI * 2)) * 1.55;
    return [cx + r * Math.cos(-Math.PI / 2 + th), cy + r * Math.sin(-Math.PI / 2 + th), 0];
  });
  return resample([...stem, ...coil.slice(1)], 440);
})();
const p2b = makeSnake("P2b", kp, { body: 11.5, swell: 0.08, tail: 40, tip: 1.8, head: 12.5, eyeSide: 1 });

/* ───────── P3 · Düğüm p (yeni) ───────── */
// Sap yukarı çıkar, göbeği çizer, sapın ÖNÜNDEN geçip dışarı çıkar; baş sola bakar. Önden geçen bölüm 3B'de gerçekten öndedir.
const knotBase = bezier([[36, 97], [[36, 80], [36, 58], [36, 40]], [[36, 23], [47, 14], [61, 14]], [[76, 14], [86, 25], [86, 40]],
  [[86, 55], [75, 65], [60, 65]], [[48, 65], [38, 60], [26, 58]], [[19, 57], [14, 54], [11, 49]]], 440);
const knotLine = knotBase.map((p, i) => [p[0], p[1], i > 300 ? -7 * Math.exp(-(((p[0] - 36) / 11) ** 2)) : i < 180 ? 2 * Math.exp(-(((p[1] - 61) / 12) ** 2)) : 0]);
const knot = makeSnake("P3a", knotLine, { body: 12, swell: 0.1, tail: 40, tip: 1.8, head: 14.5, eyeSide: -1 });
const knotSvg = (scaledLook) => () => {
  // Önden geçen bölümün çevresinde, arkadaki sapta ince boşluk
  const over = knotLine.map((_, i) => i).filter((i) => i > 300 && knotLine[i][0] < 50);
  const pts = over.map((i) => knotLine[i]), t0 = over[0] / 439, t1 = over[over.length - 1] / 439;
  const gap = taperRing(pts, (t) => knot.w(t0 + (t1 - t0) * t) + 5.2).d;
  const front = taperRing(knotLine.slice(over[0]), (t) => knot.w(t0 + (1 - t0) * t)).d;
  const id = scaledLook ? "K2" : "K1";
  return `<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="140" height="140"><rect x="-20" y="-20" width="140" height="140" fill="#fff"/><path d="${gap}" fill="#000"/></mask></defs>` +
    `<g mask="url(#${id})"><path d="${taperRing(knotLine.slice(0, over[0] + 1), (t) => knot.w(t * t0)).d}" fill="currentColor"/></g>` +
    `<path d="${front}${scaledLook ? circ(knot.eye) : ""}" fill="currentColor" fill-rule="evenodd"/>`;
};

export const DIRS = [
  { id: "P1", name: "p-piton", note: "Ana aday. Baş artık gövdenin devamı: boyun incelir, baş badem gibi şişer, göz negatif boşluk. Kuyruk iğne gibi değil, yumuşak incelir." },
  { id: "P2", name: "Kangal", note: "Sarılmış piton. Kuyruk ortada saklı, gövde dışa açıldıkça dolgunlaşır, baş kangaldan ayrılıp yukarı bakar." },
  { id: "P3", name: "Düğüm p", note: "Yeni örnek. Gövde göbeği çizip sapın önünden geçer: tek çizgiyle atılmış bir düğüm. 3B'de önden geçen bölüm gerçekten öndedir." },
];

export const MARKS = [
  { id: "P1a", dir: "P1", name: "p-piton · dengeli", note: "Gövde ortada hafif dolgun, boyunda incelir; göbeğin alt çizgisi başla biter, burun sapa bir nefes kala durur.",
    svg: p1.withEye, icon: p1.withEye, fav: p1.flat, tube: p1.tube },
  { id: "P1b", dir: "P1", name: "p-piton · ağır", note: "Apekon ağırlığı: kalın tek kütle, kısa ve küt kuyruk. 16 px'te en sağlam duran.",
    svg: p1h.withEye, icon: p1h.withEye, fav: p1h.flat, tube: p1h.tube },
  { id: "P1c", dir: "P1", name: "p-piton · pullu", note: "Pullar sitenin üçgen ağı, düzgün silüetin içine oyulmuş. Küçükte düz silüete döner; 3B'de ağ dili.",
    svg: p1s.scaled(6.2, 0.85), icon: p1s.withEye, fav: p1s.flat, tube: { ...p1s.tube, mesh: true } },
  { id: "P2a", dir: "P2", name: "Kangal", note: "İki tur; aralıklar eşit, gövde dışa doğru kalınlaşır. Profil yuvarlağına tam oturur.",
    svg: p2.withEye, icon: p2.withEye, fav: p2.flat, tube: p2.tube },
  { id: "P2b", dir: "P2", name: "Kangal p", note: "Sap yukarı çıkar, göbekte içe doğru kangal olur; baş merkezde dinlenir.",
    svg: p2b.withEye, icon: p2b.withEye, fav: p2b.flat, tube: p2b.tube },
  { id: "P2c", dir: "P2", name: "Kangal · pullu", note: "Kangalın pulları üçgen ağ: sahnenin küresiyle aynı malzeme.",
    svg: p2s.scaled(5.6, 0.8), icon: p2s.withEye, fav: p2s.flat, tube: { ...p2s.tube, mesh: true } },
  { id: "P3a", dir: "P3", name: "Düğüm p", note: "Gövde sapın önünden geçer, baş dışarıda sola bakar. Geçişteki ince boşluk derinlik verir.",
    svg: knotSvg(true), icon: knotSvg(true), fav: knotSvg(false), tube: knot.tube },
];
