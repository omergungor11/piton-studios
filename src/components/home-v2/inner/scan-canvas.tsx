'use client';

import { useEffect, useRef } from 'react';
import { drawBlueprint, FINISHED } from './blueprint';

const WIDTH = 1440;
const HEIGHT = 900;
const SIDE = 72;
const ROW = SIDE * 0.866;
const ROWS = Math.ceil(HEIGHT / ROW);
const COLS = Math.ceil((WIDTH / SIDE) * 2) + 1;
/** Üçgenler görüntüyü bu sürede yukarıdan aşağıya açar (ms). site-check.css'teki sıra gecikmesi buna göre. */
const SCAN_MS = 4200;
/** Tarama çizgisinin dağınıklığı: üçgenler bu kadar piksel içinde rastgele sırayla açılır. */
const SPREAD = 260;
/** Telefon görüntüsünde bir sütunun gösterdiği sayfa yüksekliği (px). */
const PHONE_SCREEN = 860;
/** Google'ın masaüstü görüntüsünde kalan kaydırma çubuğunun genişliği (px). */
const SCROLLBAR = 16;

const noise = (a: number, b: number) => Math.abs((Math.sin(a * 127.1 + b * 311.7) * 43758.5453) % 1);

function triangle(x: CanvasRenderingContext2D, row: number, col: number) {
  const left = (col * SIDE) / 2;
  const top = row * ROW;
  const down = (row + col) % 2 !== 0;
  x.moveTo(left, down ? top : top + ROW);
  x.lineTo(left + SIDE, down ? top : top + ROW);
  x.lineTo(left + SIDE / 2, down ? top + ROW : top);
  x.closePath();
}
function eachTriangle(run: (row: number, col: number) => void) {
  for (let row = 0; row < ROWS; row++) for (let col = -1; col < COLS; col++) run(row, col);
}

/** `idle`: durgun örgü. `busy`: ölçüm sürerken kalem site planı çizer. `image` gelince plan donar, üçgenler onu gerçek siteye çevirir. */
export default function ScanCanvas({ busy, image, label, calm }: { busy: boolean; image: string | null; label: string; calm: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const x = canvas.current?.getContext('2d');
    if (!x) return;
    let frame = 0;
    let alive = true;
    // Küçük ekranda tuval sıkışır; çizgi bir ekran pikselinin altına inerse kırık görünür.
    const pixel = WIDTH / ((canvas.current?.clientWidth || WIDTH) * window.devicePixelRatio);

    if (!image) {
      const paper = document.createElement('canvas');
      paper.width = WIDTH;
      paper.height = HEIGHT;
      const m = paper.getContext('2d');
      if (!m) return;
      m.fillStyle = '#161616';
      m.fillRect(0, 0, WIDTH, HEIGHT);
      m.strokeStyle = 'rgba(250,250,250,.09)';
      m.lineWidth = Math.max(1.5, pixel * 1.2);
      m.beginPath();
      eachTriangle((row, col) => triangle(m, row, col));
      m.stroke();
      x.drawImage(paper, 0, 0);
      if (!busy) return;

      const thin = Math.max(1.4, pixel);
      if (calm) return drawBlueprint(x, FINISHED, thin);
      const start = performance.now();
      const loop = (now: number) => {
        x.drawImage(paper, 0, 0);
        drawBlueprint(x, Math.max(0, now - start), thin);
        frame = requestAnimationFrame(loop);
      };
      frame = requestAnimationFrame(loop);
      return () => cancelAnimationFrame(frame);
    }

    const picture = new Image();
    picture.onload = () => {
      if (!alive) return;
      const { naturalWidth: w, naturalHeight: h } = picture;
      const draw = (to: CanvasRenderingContext2D) => {
        if (w < 800 && h > w * 2) {
          // Telefon görüntüsü büyütülmez: sayfanın art arda üç ekranı yan yana durur.
          const column = (HEIGHT * w) / PHONE_SCREEN;
          const gap = (WIDTH - column * 3) / 4;
          to.fillStyle = '#161616';
          to.fillRect(0, 0, WIDTH, HEIGHT);
          for (let i = 0; i < 3; i++) {
            const part = Math.min(PHONE_SCREEN, h - i * PHONE_SCREEN);
            if (part > 0) to.drawImage(picture, 0, i * PHONE_SCREEN, w, part, gap + i * (column + gap), 0, column, (part * HEIGHT) / PHONE_SCREEN);
          }
          return;
        }
        // Tam sayfa görüntüsünün yalnız ilk ekranı kullanılır; sağdaki kaydırma çubuğu dışarıda kalır.
        const inner = w >= 1000 ? w - SCROLLBAR : w;
        const height = Math.min(h, (inner * HEIGHT) / WIDTH);
        const width = (height * WIDTH) / HEIGHT;
        to.drawImage(picture, (inner - width) / 2, 0, width, height, 0, 0, WIDTH, HEIGHT);
      };
      if (calm) return draw(x);

      // Tuvalde kalan son plan karesi: tarama bunun üstünden iner.
      const plan = document.createElement('canvas');
      plan.width = WIDTH;
      plan.height = HEIGHT;
      plan.getContext('2d')?.drawImage(x.canvas, 0, 0);

      const start = performance.now();
      const scan = (now: number) => {
        const progress = Math.min(1, Math.max(0, now - start) / SCAN_MS);
        const line = progress * (HEIGHT + SPREAD);
        if (progress === 1) return draw(x);
        x.drawImage(plan, 0, 0);
        x.save();
        x.beginPath();
        eachTriangle((row, col) => {
          if (row * ROW + noise(row, col) * SPREAD < line) triangle(x, row, col);
        });
        x.clip();
        draw(x);
        x.restore();
        x.strokeStyle = 'rgba(255,255,255,.5)';
        x.lineWidth = 2;
        x.beginPath();
        eachTriangle((row, col) => {
          const gap = line - (row * ROW + noise(row, col) * SPREAD);
          if (gap > 0 && gap < 34) triangle(x, row, col);
        });
        x.stroke();
        frame = requestAnimationFrame(scan);
      };
      frame = requestAnimationFrame(scan);
    };
    picture.src = image;
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
    };
  }, [busy, image, calm]);

  return <canvas ref={canvas} className="site-check__canvas" width={WIDTH} height={HEIGHT} role={image ? 'img' : undefined} aria-label={image ? label : undefined} aria-hidden={image ? undefined : true} />;
}
