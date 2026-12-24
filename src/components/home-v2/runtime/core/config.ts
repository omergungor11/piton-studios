/**
 * core/config — bundle L56456–56493 (`tc`, `af`).
 * The scene's settings per device class; `active` is the one in use.
 */
/** bundle `tc` */
export const isMobileUA = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

/** Android: `navigator.vibrate` yalnız burada çalışır (iPhone desteklemiyor). */
export const isAndroid = /Android/i.test(navigator.userAgent);

/** Dokunmatik ya da dar ekran düzeni (MOBIL.md: `(pointer: coarse)` ya da ≤768px). Masaüstünde hep false. */
export const isTouchLayout = () => window.matchMedia("(pointer: coarse), (max-width: 768px)").matches;

/** core/frame `isLowPower` ile aynı koşul (o dosya bunu içe aktarır). Telefonda 1,5x ve ara hedefler MSAA'sız: dolgu yükü yarıya iner. */
const lowPower = isMobileUA || isTouchLayout();
const pixelRatio = Math.min(window.devicePixelRatio, lowPower ? 1.5 : 2);
const antialias = !lowPower;

/** bundle `af` */
export const sceneConfig = {
  desktop: {
    enableBlur: false,
    enableBrightness: true,
    scene: {
      backgroundIntensity: 0.08,
      environmentIntensity: 1,
      fogColor: 1446422,
      fogNear: 1,
      fogFar: 1e3,
      toneMapping: 4,
      toneMappingExposure: 1.2,
    },
    sphere: { reflectionBrightness: 0.8, reflectionContrast: 1.2 },
    performance: { pixelRatio, antialias, precision: "highp" },
    effects: { rotationInfluence: 1, heroScrollProgress: 0, brightnessRange: [1, 0.05], blurRange: [0.2, 4] },
    particles: { enable: true, count: 500, radius: 15, opacity: { min: 0.1, max: 0.6 }, movement: { speed: 0.001, drift: 0.002 } },
  },
  mobile: {
    enableBlur: false,
    enableBrightness: true,
    scene: {
      backgroundIntensity: 0.07,
      environmentIntensity: 1,
      fogColor: 1446422,
      fogNear: 1,
      fogFar: 1e3,
      toneMapping: 4,
      toneMappingExposure: 1,
    },
    sphere: { reflectionBrightness: 0.8, reflectionContrast: 1.2 },
    performance: { pixelRatio, antialias, precision: "highp" },
    effects: { rotationInfluence: 0.5, heroScrollProgress: 0, brightnessRange: [1, 0.05], blurRange: [0, 2] },
    particles: { enable: true, count: 250, radius: 10, opacity: { min: 0.1, max: 0.4 }, movement: { speed: 5e-4, drift: 0.001 } },
  },
  active: {} as Record<string, unknown>,
};
sceneConfig.active = isMobileUA ? sceneConfig.mobile : sceneConfig.desktop;
