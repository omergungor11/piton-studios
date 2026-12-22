// Piton işareti. Teslim edilen tüm çizimlerin tek kaynağı.
// Ana işaret: Kangal p (2026-12-17). Yedek: Kangal.
//   *.svg      : 64 px ve üstü (gözlü)
//   *.kucuk    : 48 px ve altı (favicon, sekme): kalın gövde, küt kuyruk, gözsüz
//   *.pullu    : büyük yüzeyler, sahne, 3B ağ hâli
import { p2, p2b, makeSnake, spiral } from "../marks3.js";
import { bezier, resample } from "../marks.js";

// Kangal p küçük boy: aynı yol, iç kıvrım biraz daha açık, kuyruk kısa ve küt
const kpSmall = makeSnake("KP_KUCUK", resample(bezier([[30, 86], [[30, 78], [30, 62], [30, 42]], [[30, 23], [43, 13], [57, 13]], [[72, 13], [84, 25], [84, 40]],
  [[84, 56], [72, 67], [57, 67]], [[50, 67], [49, 61.5], [49, 54]], [[49, 44], [53, 37], [66, 37]]], 600), 460),
  { body: 15, swell: 0.03, tail: 24, tip: 7, head: 16, neck: 0.92, eyeSide: 1 });

// Kangal küçük boy: az tur, kalın gövde, iri baş
const kSmall = (() => {
  const base = spiral(1.42, 4.5, 4.1, 3.25);
  const last = base[base.length - 1], prev = base[base.length - 8], ux = last[0] - prev[0], uy = last[1] - prev[1], m = Math.hypot(ux, uy);
  const ext = Array.from({ length: 30 }, (_, i) => { const t = (i + 1) / 30; return [last[0] + (ux / m) * 13 * t + 2 * t * t, last[1] + (uy / m) * 13 * t - 4 * t * t, 0]; });
  return makeSnake("K_KUCUK", resample([...base, ...ext], 400), { body: 16, swell: 0.04, tail: 40, tip: 3, head: 19, neck: 0.85, eyeSide: 1 });
})();

// center: kare alanlarda optik merkez. Kangal p için sınır kutusu, Kangal için kutu ile kangal merkezinin ortası (baş sağa taşar)
export const ANA = { ad: "Kangal p", svg: p2b.withEye, kucuk: kpSmall.flat, pullu: p2b.scaled(0.6, 0.75), tube: p2b.tube, center: "bbox" };
export const YEDEK = { ad: "Kangal", svg: p2.withEye, kucuk: kSmall.flat, pullu: p2.scaled(0.6, 0.75), tube: p2.tube, center: [50, 50] };
