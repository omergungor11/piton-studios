// Piton işareti: Kangal. Teslim edilen tüm çizimlerin tek kaynağı.
//   ANA    : 64 px ve üstü (gözlü)
//   KUCUK  : 48 px ve altı (favicon, sekme): az tur, kalın gövde, iri baş, gözsüz
//   PULLU  : büyük yüzeyler, sahne, 3B ağ hâli
//   YEDEK  : Kangal p, ara sıra kullanım
import { p2, p2b, makeSnake, spiral } from "../marks3.js";
import { resample } from "../marks.js";

const smallLine = (() => {
  const base = spiral(1.42, 4.5, 4.1, 3.25);
  const last = base[base.length - 1], prev = base[base.length - 8], ux = last[0] - prev[0], uy = last[1] - prev[1], m = Math.hypot(ux, uy);
  const ext = Array.from({ length: 30 }, (_, i) => { const t = (i + 1) / 30; return [last[0] + (ux / m) * 13 * t + 2 * t * t, last[1] + (uy / m) * 13 * t - 4 * t * t, 0]; });
  return resample([...base, ...ext], 400);
})();
const small = makeSnake("KUCUK", smallLine, { body: 16, swell: 0.04, tail: 40, tip: 3, head: 19, neck: 0.85, eyeSide: 1 });

export const ANA = { svg: p2.withEye, flat: p2.flat, tube: p2.tube };
export const KUCUK = { svg: small.flat, tube: small.tube };
export const PULLU = { svg: p2.scaled(0.6, 0.75), tube: { ...p2.tube, mesh: true } };
export const YEDEK = { svg: p2b.withEye, flat: p2b.flat, tube: p2b.tube };
