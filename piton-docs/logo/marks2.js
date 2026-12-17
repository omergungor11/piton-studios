// Logo arayışı, 2. tur: B (piton) ailesinin inceltilmesi + sahnenin üçgen ağıyla birleşme (pullar).
import { bezier, resample, profile, taperRing, lattice, path } from "./marks.js";

/* ───────── yardımcılar ───────── */
const f = (p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`;
// Badem baş: uç noktada, gidiş yönüne bakan; arka yuvarlak, burun daha dar ve sivri-yuvarlak
function headRing(end, prev, len, wid) {
  const dx = end[0] - prev[0], dy = end[1] - prev[1], m = Math.hypot(dx, dy) || 1, ux = dx / m, uy = dy / m;
  const out = [];
  for (let k = 0; k < 72; k++) {
    const a = (k / 72) * Math.PI * 2, c = Math.cos(a), sN = Math.sin(a);
    const x = c > 0 ? c * len * 0.62 : c * len * 0.38;           // burun ileri uzun, ense kısa
    const y = sN * (wid / 2) * (c > 0 ? 1 - 0.38 * c * c : 1);    // buruna doğru daralır
    const ox = end[0] - ux * len * 0.08, oy = end[1] - uy * len * 0.08;
    out.push([ox + x * ux - y * uy, oy + x * uy + y * ux]);
  }
  return out;
}
const ringD = (ring) => `M${ring.map(f).join("L")}Z`;
const pip = (ring) => (x, y) => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
// Gövde + baş → düz işaret (iki ayrı path: üst üste binen alanlar birbirini silmesin)
function snake({ line, w, head }) {
  const body = taperRing(line, w);
  const hr = head ? headRing(line[line.length - 1], line[line.length - 6], head[0], head[1]) : null;
  return { body, hr, svg: () => path(body.d) + (hr ? path(ringD(hr)) : "") };
}
// Pullu: aynı silüet, sitenin üçgen ağıyla doldurulmuş
function scaled(sn, s = 5.2) {
  const inB = pip(sn.body.ring), inH = sn.hr ? pip(sn.hr) : () => false;
  return () => path(lattice((x, y) => inB(x, y) || inH(x, y), s, 0.13));
}

/* ───────── B1 p-piton ───────── */
const pLine = bezier([[30, 95], [[30, 80], [30, 56], [30, 38]], [[30, 22], [42, 15], [55, 15]], [[71, 15], [80, 27], [80, 40]],
  [[80, 54], [69, 64], [55, 64]], [[48, 64], [44, 60], [43.5, 54]]]);
const pW = profile([[0, 1.6], [0.3, 13], [0.9, 12.5], [1, 9]]);
const b1a = snake({ line: pLine, w: pW, head: [21, 15] });

// Ağır: Apekon ağırlığında, kısa kuyruk, başla gövde tek kütle
const pLineH = bezier([[29, 90], [[29, 76], [29, 56], [29, 40]], [[29, 22], [42, 13], [56, 13]], [[73, 13], [84, 26], [84, 41]],
  [[84, 57], [71, 68], [56, 68]], [[48, 68], [44.5, 63], [45, 57]]]);
const pWH = profile([[0, 4], [0.22, 18], [0.9, 18], [1, 14]]);
const b1b = snake({ line: pLineH, w: pWH, head: [25, 19.5] });

/* ───────── B2 kangal ───────── */
const coil = (turns, a, b, rot) => resample(Array.from({ length: 500 }, (_, i) => {
  const th = (i / 499) * Math.PI * 2 * turns, r = a + b * th; return [50 + r * Math.cos(th + rot), 50 + r * Math.sin(th + rot), 0];
}), 280);
// Kangal: kuyruk ortada, gövde dışa kalınlaşıyor, baş en dışta yukarı bakıyor
const cLine = coil(2.15, 4, 2.55, -1.15);
const b2a = snake({ line: cLine, w: profile([[0, 1.2], [0.5, 9.5], [0.92, 12.5], [1, 9]]), head: [20, 14.5] });

// Kangal p: baş göbeğin ortasında dinleniyor, gövde dışa doğru 1.25 tur dönüp sap olarak aşağı iniyor, kuyruk sapın dibinde
const kp = (() => {
  const pts = [];
  const cx = 55, cy = 40;
  for (let i = 0; i <= 300; i++) {
    const th = (i / 300) * Math.PI * 2 * 1.32, r = 3 + 3.05 * th;    // içten dışa
    pts.push([cx + r * Math.cos(-th + 0.2), cy + r * Math.sin(-th + 0.2), 0]);
  }
  const last = pts[pts.length - 1];
  // sola-yukarıdan dönen gövde sap olarak aşağı iner
  const tail = bezier([[last[0], last[1]], [[last[0] - 6, last[1] + 6], [30, 40], [30, 58]], [[30, 70], [30, 82], [30, 95]]], 120);
  const all = resample([...pts, ...tail.slice(1)], 300).reverse();   // kuyruk (sap dibi) → baş (merkez)
  return all;
})();
const b2b = snake({ line: kp, w: profile([[0, 1.6], [0.32, 12.5], [0.82, 11], [1, 7]]), head: [16, 12] });

export const DIRS = [
  { id: "P1", name: "p-piton, inceltilmiş", note: "Ana aday. Baş artık badem biçiminde ve göbeğin içinde sapa bakıyor. Üç ağırlık: dengeli, Apekon ağırlığında ve sahnenin üçgen ağıyla pullu." },
  { id: "P2", name: "Kangal", note: "Sarılmış piton. Ortadaki 'kangal p' varyantında kangal göbeği oluşturuyor, kuyruk sap olarak iniyor: hem kangal hem p." },
];

export const MARKS = [
  { id: "P1a", dir: "P1", name: "p-piton · dengeli", note: "Gövde 13 birim, kuyruk sapın dibinde incelir, badem baş içeride.",
    svg: b1a.svg, tube: { pts: pLine, w: pW, head: [21, 15] } },
  { id: "P1b", dir: "P1", name: "p-piton · ağır", note: "Apekon'un ağırlığı: kalın, akışkan tek kütle; kısa kuyruk. Küçük boyda en güçlü.",
    svg: b1b.svg, tube: { pts: pLineH, w: pWH, head: [25, 19.5] } },
  { id: "P1c", dir: "P1", name: "p-piton · pullu", note: "Aynı silüet, pullar sitenin üçgen ağı. Büyükte doku, küçükte silüet okunur; 3B'de ağ görünümü doğal karşılığı.",
    svg: scaled(b1a), icon: b1a.svg, tube: { pts: pLine, w: pW, head: [21, 15], mesh: true } },
  { id: "P2a", dir: "P2", name: "Kangal · inceltilmiş", note: "İki tur, baş en dışta yukarı bakar. Rozet gibi; profil yuvarlağına tam oturur.",
    svg: b2a.svg, tube: { pts: cLine, w: profile([[0, 1.2], [0.5, 9.5], [0.92, 12.5], [1, 9]]), head: [20, 14.5] } },
  { id: "P2b", dir: "P2", name: "Kangal p", note: "Baş göbeğin ortasında dinlenir, gövde kangal olup sap olarak iner, kuyruk dipte incelir.",
    svg: b2b.svg, tube: { pts: kp, w: profile([[0, 1.6], [0.32, 12.5], [0.82, 11], [1, 7]]), head: [16, 12] } },
  { id: "P2c", dir: "P2", name: "Kangal · pullu", note: "Kangalın pulları sitenin üçgen ağı: sahne ile piton tek işarette.",
    svg: scaled(b2a, 4.8), icon: b2a.svg, tube: { pts: cLine, w: profile([[0, 1.2], [0.5, 9.5], [0.92, 12.5], [1, 9]]), head: [20, 14.5], mesh: true } },
];
