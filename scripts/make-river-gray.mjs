// Projeler galerisinin gri kareleri: public/v2/images/river/*.webp → river-gray/ (gri, yarı parlaklık, kare zemini #141416 üstünde %90).
// Önceden CSS `filter: grayscale(1) brightness(0.5)` ile yapılıyordu; akan 40 karede her karede yeniden boyandığı için
// sayfayı ~50 fps'e düşürüyordu; görselin %90 opaklığı da ayrıca maliyetliydi (2026-12-21 ölçümü). Yeni proje görseli eklenince: `node scripts/make-river-gray.mjs`.
import { createRequire } from 'node:module';
import { mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const require = createRequire(import.meta.url);
const sharp = require(require.resolve('sharp', { paths: [require.resolve('next')] }));

const SRC = 'public/v2/images/river';
const OUT = 'public/v2/images/river-gray';
mkdirSync(OUT, { recursive: true });

for (const file of readdirSync(SRC).filter((f) => f.endsWith('.webp'))) {
  await sharp(join(SRC, file)).grayscale().linear(0.45, 2).webp({ quality: 72 }).toFile(join(OUT, file));
}
console.log(`${readdirSync(OUT).length} gri kare: ${OUT}`);
