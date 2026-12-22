/**
 * gl/frame-size — kare döngüsünün okuduğu ekran ölçüsü ve kaydırmanın sustuğu an.
 *
 * Mobil tarayıcıda `window.innerHeight` de layout'u o anda hesaplatır; ölçü resize ve scroll olaylarında (stil
 * yazılmadan önce) okunur, döngü buradan alır.
 */
let width = window.innerWidth;
let height = window.innerHeight;
let scrolledAt = -1e9;

const read = () => {
  width = window.innerWidth;
  height = window.innerHeight;
};
window.addEventListener("resize", read, { passive: true, capture: true });
window.addEventListener(
  "scroll",
  () => {
    read();
    scrolledAt = performance.now();
  },
  { passive: true, capture: true },
);

export const viewWidth = () => width;
export const viewHeight = () => height;

/** 100svh, px. Adres çubuğu açılıp kapanınca değişmez: kaydırma mesafeleri buna bağlanır, yoksa bölümler kaydırırken yer değiştirir. */
let steady = 0;
let steadyWidth = -1;
export function steadyHeight() {
  if (steadyWidth === width) return steady;
  const probe = document.createElement("div");
  probe.style.cssText = "position:fixed;top:0;visibility:hidden;pointer-events:none;height:100vh;height:100svh";
  document.body.append(probe);
  steady = probe.offsetHeight || height;
  probe.remove();
  steadyWidth = width;
  return steady;
}

/** Son `ms` içinde sayfa kaydı mı? */
export const scrolledWithin = (ms: number) => performance.now() - scrolledAt < ms;

/** Uzun işi parçalara bölerken tarayıcıya sıra verir. iOS'ta requestIdleCallback yok. */
export const breathe = () =>
  new Promise<void>((resolve) => {
    if (window.requestIdleCallback) window.requestIdleCallback(() => resolve(), { timeout: 200 });
    else setTimeout(resolve, 0);
  });

/** Bölünemeyen ağır iş için: kaydırma durunca, en geç `timeout` ms sonra. */
export async function quietMoment(timeout = 2000) {
  const end = performance.now() + timeout;
  while (scrolledWithin(200) && performance.now() < end) await new Promise((resolve) => setTimeout(resolve, 100));
  await breathe();
}
