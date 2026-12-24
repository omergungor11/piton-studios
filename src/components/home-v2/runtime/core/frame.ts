/**
 * core/frame — kare başına bir kez okunan kaydırma konumu ve cihazın çizim bütçesi.
 *
 * `window.scrollY` stil yazıldıktan sonra okunursa tarayıcı layout'u o anda yeniden hesaplar; motorda onlarca yer bunu
 * her karede yapıyordu. Kare döngüsünde ve scroll dinleyicilerinde `frameScrollY()` kullanılır. Kaydırmayı kendisi
 * değiştiren kod (scrollTo sonrası aynı görevde konum okuyan) `window.scrollY` okumaya devam eder.
 */
import { gsap } from "@/components/home-v2/runtime/core/lib";
import { isMobileUA, isTouchLayout } from "@/components/home-v2/runtime/core/config";

let y = window.scrollY;
const read = () => {
  y = window.scrollY;
};
window.addEventListener("scroll", read, { passive: true, capture: true });
gsap.ticker.add(read, false, true); // öncelikli: aynı karedeki diğer ticker işlerinden önce

/** Bu karenin kaydırma konumu (px); layout tetiklemez. */
export const frameScrollY = () => y;

/** Telefon/tablet: çizim bütçesi kısılır. Masaüstünde false, görüntü değişmez. */
export const isLowPower = isMobileUA || isTouchLayout();
