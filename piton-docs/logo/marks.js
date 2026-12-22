// Piton logo arayışı: dört yön × üç örnek. Her işaret 100×100 çizim alanında tanımlanır.
// Yılan işaretleri tek bir merkez çizgisi + kalınlık profilinden üretilir; aynı tanım hem düz SVG'yi
// hem de 3B yuvarlak gövdeyi (viewer.js) verir, böylece ikon ve 3B nesne birebir aynı formdur.

/* ───────── geometri yardımcıları ───────── */
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);
// Kübik Bézier zinciri: [[x0,y0], [c1, c2, p], [c1, c2, p], ...] → yay uzunluğuna göre eşit aralıklı noktalar
export function bezier(chain, n = 240) {
  const raw = [];
  let p0 = chain[0];
  for (const [c1, c2, p] of chain.slice(1)) {
    for (let i = 0; i < 60; i++) {
      const t = i / 60, u = 1 - t;
      raw.push([u * u * u * p0[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p[0],
                u * u * u * p0[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p[1], 0]);
    }
    p0 = p;
  }
  raw.push([p0[0], p0[1], 0]);
  return resample(raw, n);
}
export function resample(pts, n) {
  const d = [0];
  for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], (pts[i][2] || 0) - (pts[i - 1][2] || 0)));
  const L = d[d.length - 1], out = [];
  for (let k = 0, j = 0; k < n; k++) {
    const s = (k / (n - 1)) * L;
    while (j < d.length - 2 && d[j + 1] < s) j++;
    const t = (s - d[j]) / (d[j + 1] - d[j] || 1);
    out.push([lerp(pts[j][0], pts[j + 1][0], t), lerp(pts[j][1], pts[j + 1][1], t), lerp(pts[j][2] || 0, pts[j + 1][2] || 0, t)]);
  }
  return out;
}
// Kalınlık profili: [[t, genişlik], ...] doğrusal + yumuşak geçiş
export const profile = (stops) => (t) => {
  for (let i = 1; i < stops.length; i++) if (t <= stops[i][0]) {
    const [t0, w0] = stops[i - 1], [t1, w1] = stops[i];
    return lerp(w0, w1, smooth((t - t0) / (t1 - t0 || 1)));
  }
  return stops[stops.length - 1][1];
};
// Merkez çizgisi + genişlik → yuvarlak uçlu dolu şekil (SVG path)
export function taper(pts, w) { return taperRing(pts, w).d; }
export function taperRing(pts, w) {
  const n = pts.length, L = [], R = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1]; const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
    const h = w(i / (n - 1)) / 2;
    L.push([pts[i][0] - ty * h, pts[i][1] + tx * h]); R.push([pts[i][0] + ty * h, pts[i][1] - tx * h]);
  }
  const f = (p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`;
  // Yuvarlak uç: merkez etrafında, gövdenin dışına (ileri ya da geri yöne) doğru yarım daire
  const cap = (c, from, dir, h) => {
    if (h < 0.05) return [];
    const a0 = Math.atan2(from[1] - c[1], from[0] - c[0]), aD = Math.atan2(dir[1], dir[0]);
    let dl = aD - a0; while (dl > Math.PI) dl -= 2 * Math.PI; while (dl <= -Math.PI) dl += 2 * Math.PI;
    const sw = dl > 0 ? Math.PI : -Math.PI, out = [];
    for (let k = 1; k < 18; k++) { const a = a0 + (sw * k) / 18; out.push([c[0] + h * Math.cos(a), c[1] + h * Math.sin(a)]); }
    return out;
  };
  const tE = [pts[n - 1][0] - pts[n - 2][0], pts[n - 1][1] - pts[n - 2][1]], tS = [pts[0][0] - pts[1][0], pts[0][1] - pts[1][1]];
  const ring = [...L, ...cap(pts[n - 1], L[n - 1], tE, w(1) / 2), ...R.slice().reverse(), ...cap(pts[0], R[0], tS, w(0) / 2)];
  return { d: `M${ring.map(f).join("L")}Z`, ring };
}
// Eşkenar üçgen kafes: merkezi koşulu sağlayan üçgenler, aralıklı (sahnenin ağı)
export function lattice(inside, s = 7, gap = 0.16, box = [0, 0, 100, 100]) {
  const h = (s * Math.sqrt(3)) / 2; let d = "";
  for (let r = 0; box[1] + r * h < box[3]; r++) for (let c = -1; box[0] + (c * s) / 2 < box[2]; c++) {
    const x = box[0] + (c * s) / 2 + (r % 2 ? s / 2 : 0), y = box[1] + r * h, up = (c + r) % 2 === 0;
    const P = up ? [[x, y + h], [x + s / 2, y], [x + s, y + h]] : [[x, y], [x + s, y], [x + s / 2, y + h]];
    const cx = (P[0][0] + P[1][0] + P[2][0]) / 3, cy = (P[0][1] + P[1][1] + P[2][1]) / 3;
    if (!inside(cx, cy)) continue;
    const Q = P.map(([px, py]) => [lerp(px, cx, gap), lerp(py, cy, gap)]);
    d += `M${Q.map((q) => q.map((v) => v.toFixed(2)).join(" ")).join("L")}Z`;
  }
  return d;
}
// Yazı: Outfit 500, 37 birim, -0.8 aralık; ölçüm: p 9.63, ı 30.29, t 38.08, o 50.74, n 70.77 (x başlangıçları)
export const WORD = (inner) => `<text x="50" y="62" text-anchor="middle" font-family="Outfit" font-weight="500" font-size="37" letter-spacing="-0.8" fill="currentColor">${inner}</text>`;
// Halka: dış yarıçap r, kalınlık k (evenodd; 3B kabartmada da delikli çıkar)
export const RING = (cx, cy, r, k) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0ZM${cx - r + k} ${cy}a${r - k} ${r - k} 0 1 0 ${2 * (r - k)} 0a${r - k} ${r - k} 0 1 0 ${-2 * (r - k)} 0Z`;
export const path = (d, extra = "") => `<path d="${d}" fill="currentColor" fill-rule="evenodd" ${extra}/>`;

/* ───────── B · Pitondan: yılan gövdeleri ───────── */
// B1: "p"yi çizen piton. Kuyruk sapın dibinde, gövde yukarı çıkıp göbeği çiziyor, baş göbeğin içinde sapa dönük.
const pSnakeLine = bezier([[30, 95], [[30, 80], [30, 56], [30, 38]], [[30, 22], [42, 15], [55, 15]], [[71, 15], [80, 27], [80, 40]],
  [[80, 54], [69, 64], [55, 64]], [[46, 64], [41, 59], [44, 50]]]);
const pSnakeW = profile([[0, 1.2], [0.3, 13], [0.86, 13], [0.93, 9.5], [0.985, 13.5], [1, 12]]);
// B2: üstten görünen kangal. Kuyruk ortada ince, gövde dışa doğru kalınlaşıyor, baş en dışta.
const coilLine = resample(Array.from({ length: 400 }, (_, i) => {
  const th = (i / 399) * Math.PI * 4.6, r = 5 + 2.45 * th; return [50 + r * Math.cos(th - 1.2), 50 + r * Math.sin(th - 1.2), 0];
}), 260);
const coilW = profile([[0, 1], [0.45, 9], [0.88, 13], [0.94, 10.5], [0.985, 14], [1, 13]]);
// B3: küreyi saran piton. Sitenin küresi + çevresinde tek tur dolanan gövde (önde üstten geçer, arkada kaybolur).
const orbitPts = (() => {
  const out = [], tilt = 0.34, rot = -0.36, R = 43;
  for (let i = 0; i < 300; i++) {
    const th = -0.35 + (i / 299) * Math.PI * 1.85;
    let x = R * Math.cos(th), y = 0, z = R * Math.sin(th);
    [y, z] = [y * Math.cos(tilt) - z * Math.sin(tilt), y * Math.sin(tilt) + z * Math.cos(tilt)];
    [x, y] = [x * Math.cos(rot) - y * Math.sin(rot), x * Math.sin(rot) + y * Math.cos(rot)];
    out.push([50 + x, 50 + y, z]);
  }
  return resample(out, 260);
})();
const orbitW = profile([[0, 1], [0.4, 8], [0.85, 9.5], [0.93, 7.5], [0.985, 11], [1, 10]]);
function orbitSvg() {
  // Gövdeyi ön (z<0, bakana yakın) ve arka parçalara ayır; arka parça küreyle örtülür, ön parça küreyi keser.
  const front = [], back = [];
  orbitPts.forEach((p, i) => (p[2] < 0 ? front : back).push(i));
  const seg = (idx) => { const pts = idx.map((i) => orbitPts[i]); const t0 = idx[0] / 259, t1 = idx[idx.length - 1] / 259; return taper(pts, (t) => orbitW(lerp(t0, t1, t))); };
  const runs = (idx) => idx.reduce((a, i) => { const l = a[a.length - 1]; if (l && i === l[l.length - 1] + 1) l.push(i); else a.push([i]); return a; }, []);
  const backD = runs(back).map(seg).join(""), frontRuns = runs(front);
  const frontD = frontRuns.map(seg).join("");
  // Önden geçen gövdenin çevresinde kürede ince boşluk: gövdeyi 3.4 birim kalın çizip küreden çıkar (maske yerine kesme: evenodd değil, ayrı katman)
  const gapD = frontRuns.map((idx) => { const pts = idx.map((i) => orbitPts[i]); const t0 = idx[0] / 259, t1 = idx[idx.length - 1] / 259; return taper(pts, (t) => orbitW(lerp(t0, t1, t)) + 6); }).join("");
  return `<defs><mask id="M_ORB" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><rect width="100" height="100" fill="#fff"/><path d="${gapD}" fill="#000"/></mask></defs>` +
    path(backD) + `<circle cx="50" cy="50" r="25" fill="currentColor" mask="url(#M_ORB)"/>` + path(frontD);
}

/* ───────── A · Sahneden: üçgen ağlı küre ───────── */
const inCircle = (cx, cy, r) => (x, y) => (x - cx) ** 2 + (y - cy) ** 2 < r * r;
// A1: ağ küre, bir yaması eksik (sitedeki kırılma anı)
const a1 = lattice((x, y) => inCircle(50, 50, 40)(x, y) && !(Math.abs(x - 61) < 11 && Math.abs(y - 39) < 9.5 && (x - 50) + (61 - y) > -6), 7.6, 0.15);
// A2: dolu küre, üçgen bir parçası kopmuş ve yanında süzülüyor
const a2 = () => {
  const cut = "M58 20 L80 32 L64 46 Z";
  return `<defs><mask id="M_A2" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><rect width="100" height="100" fill="#fff"/><path d="${cut}" fill="#000" transform="translate(0 0)"/></mask></defs>` +
    `<circle cx="50" cy="52" r="34" fill="currentColor" mask="url(#M_A2)"/>` + path("M70 9 L88 18.5 L75 29.5 Z");
};
// A3: birkaç büyük yüzlü küre (geodezik), kuzeybatı yüzü kırmızı değil, boş: dönen bir taş gibi
const a3 = () => {
  const V = (a, r) => [50 + r * Math.cos(a), 50 + r * Math.sin(a)];
  const outer = Array.from({ length: 6 }, (_, i) => V(-Math.PI / 2 + (i * Math.PI) / 3, 40));
  const inner = Array.from({ length: 3 }, (_, i) => V(-Math.PI / 2 + Math.PI / 3 + (i * 2 * Math.PI) / 3, 18));
  const tris = [[0, 1, "i0"], [1, 2, "i0"], [2, 3, "i1"], [3, 4, "i1"], [4, 5, "i2"], [5, 0, "i2"], ["i0", 2, "i1"], ["i1", 4, "i2"], ["i2", 0, "i0"], ["i0", "i1", "i2"]];
  const P = (k) => (typeof k === "string" ? inner[+k[1]] : outer[k]);
  let d = "";
  tris.forEach((t, j) => {
    if (j === 6) return; // tek eksik yüz
    const pts = t.map(P), c = [(pts[0][0] + pts[1][0] + pts[2][0]) / 3, (pts[0][1] + pts[1][1] + pts[2][1]) / 3];
    const q = pts.map(([x, y]) => [lerp(x, c[0], 0.09), lerp(y, c[1], 0.09)]);
    d += `M${q.map((p) => p.map((v) => v.toFixed(2)).join(" ")).join("L")}Z`;
  });
  return path(d);
};

/* ───────── D · Harf monogramı ───────── */
// D1: tek kalınlıkta geometrik p; göbek sapa kapanmıyor, ucu içeri kıvrılıyor (Patreon'un ayrık daire + çubuğundan farklı)
const d1Line = bezier([[30, 94], [[30, 70], [30, 50], [30, 40]], [[30, 24], [41, 16], [55, 16]], [[69, 16], [79, 27], [79, 40]], [[79, 53], [69, 63], [56, 63]], [[49, 63], [44, 58], [44, 52]]], 200);
// D2: üçgen ağından p
const d2 = lattice((x, y) => (x > 22 && x < 37 && y > 18 && y < 94) || ((x - 54) ** 2 + (y - 40) ** 2 < 27 ** 2 && (x - 54) ** 2 + (y - 40) ** 2 > 11 ** 2 && x > 30), 7.4, 0.15);
// D3: kalın sap + göbek, aralarında 45° kesik: iki parça tek harf
const d3 = () => path("M20 16 h17 v78 h-17 Z") + path("M44 16 A26 26 0 1 1 44 68 L44 52.5 A10.5 10.5 0 1 0 44 31.5 Z") ;

/* ───────── C · Yazı detayı (küçük harf "piton", Outfit) ───────── */

export const DIRS = [
  { id: "B", name: "Pitondan türeyen", note: "İsmin kendisi: tek parça, kalınlığı değişen bir piton gövdesi. Aynı merkez çizgisinden 3B'de gerçek, yuvarlak bir gövde çıkıyor." },
  { id: "A", name: "Sahneden türeyen", note: "Sitenin üçgen ağlı küresi. Sosyal ve video diliyle doğrudan bağlı; ikon sitenin 3B sahnesinin özeti." },
  { id: "D", name: "Harf monogramı", note: "Yeni bir \"p\". Şu anki çubuk + daire (Patreon'a benzeyen) yapıdan net ayrışan biçimler." },
  { id: "C", name: "Yazı detayı", note: "Küçük harfli \"piton\" kalır, bir harfe özel detay eklenir. İkon, o detaydan türetilir." },
];

export const MARKS = [
  { id: "B1", dir: "B", name: "p-piton", note: "Kuyruk sapın dibinde incelir, gövde göbeği çizer, baş içeride sapa döner. Hem p hem piton.",
    svg: () => path(taper(pSnakeLine, pSnakeW)), tube: { pts: pSnakeLine, w: pSnakeW } },
  { id: "B2", dir: "B", name: "Kangal", note: "Üstten görünen sarılmış piton. Ortadan dışa kalınlaşan tek gövde; her boyda yuvarlak bir rozet.",
    svg: () => path(taper(coilLine, coilW)), tube: { pts: coilLine, w: coilW } },
  { id: "B3", dir: "B", name: "Küre ve piton", note: "Sitenin küresi ve onu saran piton: iki dünya tek işarette. 3B'de gövde kürenin gerçekten etrafından dolanır.",
    svg: orbitSvg, tube: { pts: orbitPts, w: orbitW, sphere: [50, 50, 0, 25] } },
  { id: "A1", dir: "A", name: "Ağ küre", note: "Sitedeki küre, kırılma anında: üçgen ağ, bir yaması eksik.", svg: () => path(a1) },
  { id: "A2", dir: "A", name: "Kopan parça", note: "Dolu küre ve ondan kopan tek üçgen. 16 px'te bile okunur.", svg: a2 },
  { id: "A3", dir: "A", name: "Yüzlü taş", note: "Az sayıda büyük yüzle kesilmiş küre; bir yüzü eksik.", svg: a3 },
  { id: "D1", dir: "D", name: "Kıvrık p", note: "Tek kalınlıkta çizgi; göbek sapa kapanmaz, ucu içeri kıvrılır.", svg: () => path(taper(d1Line, () => 13)), tube: { pts: d1Line, w: () => 13 } },
  { id: "D2", dir: "D", name: "Ağ p", note: "Sahnedeki üçgen ağından örülmüş p. Büyükte zengin, küçükte silüet.", svg: () => path(d2) },
  { id: "D3", dir: "D", name: "Kesik p", note: "Kalın sap ve halka göbek arasında ince bir boşluk: iki parça, tek harf.", svg: d3 },
  { id: "C1", dir: "C", name: "i noktası", note: "\"i\"nin noktası sahnenin üçgeni; kırmızı tek vurgu. İkon: üçgen.", wordmark: true,
    svg: () => `${WORD("pıton")}<path d="M30.9 32.6 L37.3 32.6 L34.1 38.1 Z" fill="#c4202f"/>`,
    icon: () => path("M20 30 L80 30 L50 82 Z") },
  { id: "C2", dir: "C", name: "o küre", note: "\"o\" sitenin küresi: dolu daire. İkon: küre.", wordmark: true,
    svg: () => `${WORD('pit<tspan fill-opacity="0">o</tspan>n')}<circle cx="60.4" cy="52.7" r="9.9" fill="currentColor"/>`,
    icon: () => `<circle cx="50" cy="50" r="34" fill="currentColor"/>` },
  { id: "C3", dir: "C", name: "Kuyruklu p", note: "\"p\"nin inişi incelerek kıvrılan bir kuyruk. İkon: kuyruklu p.", wordmark: true,
    svg: () => `${WORD('<tspan fill-opacity="0">p</tspan>iton')}` +
      path(taper(bezier([[14, 43.5], [[14, 56], [14, 64], [14, 70]], [[14, 76.5], [11.5, 80], [7, 79]]], 90), profile([[0, 4.5], [0.55, 4.3], [1, 0.7]]))) +
      path(RING(21.4, 52.7, 9.5, 5.1)),
    icon: () => path(taper(bezier([[32, 26], [[32, 50], [32, 68], [32, 78]], [[32, 90], [25, 95], [16, 91]]], 120), profile([[0, 14], [0.6, 13], [1, 1.4]]))) + path(RING(55, 44, 23, 13)) },
];
