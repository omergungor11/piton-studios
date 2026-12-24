/**
 * Site kontrolü görüntü beklerken çizilen plan: bir kalem, sayfa iskeletini parça parça kurar; plan bitince durur,
 * silinir ve sıradaki sayfa düzenine geçer (ölçüm iki dakikayı bulabilir, aynı şey dönüp durmasın).
 * Koordinatlar 1440×900 tuvale göre.
 */

type Kind = 'box' | 'image' | 'text' | 'button' | 'play';
type Piece = readonly [kind: Kind, x: number, y: number, w: number, h: number];

const NAV: Piece[] = [
  ['box', 72, 48, 1296, 76],
  ['button', 100, 70, 120, 32],
  ['text', 620, 80, 84, 12],
  ['text', 740, 80, 84, 12],
  ['text', 860, 80, 84, 12],
  ['button', 1220, 68, 120, 36],
];

const LAYOUTS: Piece[][] = [
  // Açılış: solda başlık, sağda görsel, altta üç kart.
  [
    ...NAV,
    ['text', 72, 196, 560, 44],
    ['text', 72, 262, 430, 44],
    ['text', 72, 346, 500, 14],
    ['text', 72, 376, 460, 14],
    ['button', 72, 428, 196, 60],
    ['image', 728, 172, 640, 340],
    ['image', 72, 564, 408, 150],
    ['image', 516, 564, 408, 150],
    ['image', 960, 564, 408, 150],
    ['text', 72, 738, 220, 16],
    ['text', 516, 738, 260, 16],
    ['text', 960, 738, 190, 16],
  ],
  // Mağaza: geniş kampanya alanı, dört ürün.
  [
    ...NAV,
    ['image', 72, 164, 1296, 250],
    ['text', 120, 230, 420, 40],
    ['button', 120, 310, 180, 54],
    ...[72, 408, 744, 1080].flatMap((x): Piece[] => [
      ['image', x, 454, 288, 220],
      ['text', x, 698, 190, 16],
      ['button', x + 208, 692, 80, 28],
    ]),
  ],
  // Tanıtım: ortada başlık ve video, altta üç sütun yazı.
  [
    ...NAV,
    ['text', 380, 176, 680, 44],
    ['text', 500, 246, 440, 14],
    ['button', 622, 288, 196, 56],
    ['box', 280, 384, 880, 268],
    ['play', 672, 470, 96, 96],
    ...[280, 592, 904].flatMap((x): Piece[] => [
      ['text', x, 690, 150, 18],
      ['text', x, 724, 240, 12],
      ['text', x, 746, 200, 12],
    ]),
  ],
];

/** Parçalar bu arayla başlar, her biri DRAW kadar çizilir (ms). */
const STEP = 380;
const DRAW = 760;
const HOLD = 2200;
const ERASE = 600;

const LINE = '168,196,255';
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const inOut = (v: number) => (v < 0.5 ? 4 * v ** 3 : 1 - (-2 * v + 2) ** 3 / 2);
const out = (v: number) => 1 - (1 - v) ** 4;
const lengthOf = (pieces: Piece[]) => (pieces.length - 1) * STEP + DRAW + HOLD + ERASE;
const TOTAL = LAYOUTS.reduce((sum, pieces) => sum + lengthOf(pieces), 0);

const round = ([kind, , , , h]: Piece) => (kind === 'button' || kind === 'text' || kind === 'play' ? h / 2 : 10);

/** Dikdörtgenin çevresinde `p` oranındaki nokta: kalemin ucu. */
function tip([, x, y, w, h]: Piece, p: number): [number, number] {
  let d = p * 2 * (w + h);
  if (d <= w) return [x + d, y];
  d -= w;
  if (d <= h) return [x + w, y + d];
  d -= h;
  if (d <= w) return [x + w - d, y + h];
  return [x, y + h - (d - w)];
}

function drawPiece(c: CanvasRenderingContext2D, piece: Piece, p: number, time: number, thin: number) {
  const [kind, x, y, w, h] = piece;
  const around = 2 * (w + h);
  c.lineWidth = thin * 1.5;
  c.strokeStyle = `rgba(${LINE},.75)`;
  c.beginPath();
  // `roundRect` Safari 16'dan önce yok; orada köşeler düz kalır.
  if ('roundRect' in c) c.roundRect(x, y, w, h, round(piece));
  else (c as CanvasRenderingContext2D).rect(x, y, w, h);
  c.setLineDash([around * p, around]);
  c.stroke();
  c.setLineDash([]);

  // Çizgi kapanırken içi dolar; dolan yüzeyin üstünden yavaş bir ışık geçer.
  const filled = out(clamp((p - 0.6) / 0.4));
  if (!filled) return;
  const light = Math.max(0, 1 - Math.abs(((time / 2400) % 1) * 2200 - 380 - (x + w / 2)) / 340);
  c.fillStyle = `rgba(${LINE},${filled * ((kind === 'text' ? 0.2 : kind === 'button' ? 0.24 : 0.05) + light * 0.1)})`;
  c.fill();
  c.lineWidth = thin;
  c.strokeStyle = `rgba(${LINE},.3)`;
  c.beginPath();
  if (kind === 'image') {
    c.moveTo(x, y);
    c.lineTo(x + w * filled, y + h * filled);
    c.moveTo(x + w, y);
    c.lineTo(x + w - w * filled, y + h * filled);
  }
  if (kind === 'play') {
    c.moveTo(x + w * 0.4, y + h * 0.3);
    c.lineTo(x + w * 0.72, y + h * 0.5);
    c.lineTo(x + w * 0.4, y + h * 0.7);
    c.closePath();
  }
  c.stroke();
}

/** Çizilen parçanın kenar hizaları ve ölçü çizgisi. */
function drawGuides(c: CanvasRenderingContext2D, [, x, y, w, h]: Piece, alpha: number, thin: number) {
  c.lineWidth = thin;
  c.strokeStyle = `rgba(${LINE},${alpha * 0.32})`;
  c.setLineDash([10, 10]);
  c.beginPath();
  for (const gx of [x, x + w]) {
    c.moveTo(gx, 0);
    c.lineTo(gx, 900);
  }
  for (const gy of [y, y + h]) {
    c.moveTo(0, gy);
    c.lineTo(1440, gy);
  }
  c.stroke();
  c.setLineDash([]);
  c.strokeStyle = `rgba(${LINE},${alpha * 0.8})`;
  c.beginPath();
  c.moveTo(x, y - 18);
  c.lineTo(x + w, y - 18);
  for (const gx of [x, x + w]) {
    c.moveTo(gx - 6, y - 12);
    c.lineTo(gx + 6, y - 24);
  }
  c.stroke();
}

/** `time`: başlangıçtan beri geçen süre (ms). `thin`: tuvalde bir ekran pikseli. */
export function drawBlueprint(c: CanvasRenderingContext2D, time: number, thin: number) {
  let left = time % TOTAL;
  let at = 0;
  while (left >= lengthOf(LAYOUTS[at])) left -= lengthOf(LAYOUTS[at++]);
  const pieces = LAYOUTS[at];
  const erase = clamp((left - (lengthOf(pieces) - ERASE)) / ERASE);

  c.save();
  c.globalAlpha = 1 - out(erase);
  c.lineJoin = 'round';
  let active = -1;
  pieces.forEach((piece, i) => {
    const p = inOut(clamp((left - i * STEP) / DRAW));
    if (p <= 0) return;
    if (p < 1) active = i;
    drawPiece(c, piece, p, time, thin);
  });

  if (active >= 0) {
    // Kalem bir önceki parçadan yenisine süzülür, sonra onun çevresini izler.
    const local = left - active * STEP;
    const from = active ? tip(pieces[active - 1], inOut(clamp((local + STEP) / DRAW))) : ([720, 450] as [number, number]);
    const to = tip(pieces[active], inOut(clamp(local / DRAW)));
    const move = inOut(clamp(local / 260));
    const px = from[0] + (to[0] - from[0]) * move;
    const py = from[1] + (to[1] - from[1]) * move;
    drawGuides(c, pieces[active], Math.sin(Math.PI * clamp(local / DRAW)), thin);
    c.strokeStyle = '#fafafa';
    c.lineWidth = thin * 1.5;
    c.beginPath();
    c.moveTo(px - 22, py);
    c.lineTo(px + 22, py);
    c.moveTo(px, py - 22);
    c.lineTo(px, py + 22);
    c.moveTo(px + 9, py);
    c.arc(px, py, 9, 0, Math.PI * 2);
    c.stroke();
  }
  c.restore();
}

/** Hareket azaltılmışsa gösterilen durağan plan: ilk düzenin bitmiş hâli. */
export const FINISHED = (LAYOUTS[0].length - 1) * STEP + DRAW + 1;
