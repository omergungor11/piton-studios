// Kitin tek format kaynağı. Hem tarayıcı runtime'ı hem render.mjs bunu okur.
//
// safe: metnin ve önemli öğenin durması gereken iç kenar (px).
//   feed45: Instagram profil ızgarası 2025'ten beri 3:4 gösterir; 4:5 gönderinin
//           iki yanından ~34 px kesilir. Metin bu kırpmanın içinde kalmalı.
//   story/reel: Meta reklam rehberindeki güvenli alan (üst %14, alt %35, yan %6).
//   reel: ayrıca profil ızgarasında ortadaki 1080x1440 görünür (üst/alt 240 px).
// Kontroller (runtime/checks.js) bu sınırları ölçer; tasarımda da CSS değişkeni olarak gelir.

export const FORMATS = {
  feed45: {
    label: "Feed 4:5",
    width: 1080,
    height: 1350,
    use: "Organik gönderi ve reklam. Meta planlayıcısı (API) feed'de en fazla 4:5 kabul eder: ana format.",
    safe: { top: 64, right: 98, bottom: 64, left: 98 },
  },
  feed34: {
    label: "Feed 3:4",
    width: 1080,
    height: 1440,
    use: "Uygulamadan elle yüklenen gönderi; ızgarada kırpılmadan görünür.",
    safe: { top: 64, right: 64, bottom: 64, left: 64 },
  },
  square: {
    label: "Kare 1:1",
    width: 1080,
    height: 1080,
    use: "Facebook feed ve reklam yerleşimleri. Instagram ızgarasında iki yanı kesilir.",
    safe: { top: 64, right: 64, bottom: 64, left: 64 },
  },
  story: {
    label: "Story 9:16",
    width: 1080,
    height: 1920,
    use: "Story ve story reklamı.",
    safe: { top: 270, right: 65, bottom: 672, left: 65 },
  },
  reel: {
    label: "Reel kapağı 9:16",
    width: 1080,
    height: 1920,
    use: "Reel kapağı: hem reel arayüzünde hem 3:4 profil ızgarasında okunur.",
    safe: { top: 270, right: 65, bottom: 672, left: 65 },
  },
};

// Okunabilirlik standardı (PUBLISHING-PLAN.md'deki mobil standardın ölçülebilir hali).
// Her metin öğesi data-role taşır; değer, 1080 px genişlikteki en küçük font boyutudur.
export const MIN_FONT = {
  display: 56,
  title: 44,
  lead: 26,
  body: 26,
  card: 24,
  micro: 20,
};

// WCAG kontrast eşikleri. "büyük" = 36 px üstü ya da 28 px üstü kalın.
export const MIN_CONTRAST = { normal: 4.5, large: 3 };
