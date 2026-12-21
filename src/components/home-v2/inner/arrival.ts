import { gsap } from 'gsap';
import { EASE_OUT } from '../runtime/core/ease';

/**
 * İç sayfaların hareket katmanı için ortak parçalar (about-motion, contact-motion).
 *
 * Motorun `data-reveal` girişleri sayfanın ilk ekranında yükleme ekranının altında oynar ve görünmeden biter. `arrive` ilk
 * ekrandaki öğeleri sayfa açıldıktan sonra (yükleme ekranı/sayfa geçişi bitince) motorun satır girişiyle aynı ölçüde getirir;
 * ilk ekranın altındakiler kaydırınca gelir. Öğeler JS çalışana kadar görünürdür; hareketi azalt açıkken hiç gizlenmez.
 */

/** Motor hiç açılmazsa bu süreden sonra beklemeden gösterilir. */
const GATE_TIMEOUT_MS = 10000;
/** Motorun satır girişi (sections/reveal: opacity 0, y 18 → 0,8 sn, power4.out, 0,06 aralık). */
const HIDDEN = { opacity: 0, y: 18 };
const DURATION = 0.8;
const STAGGER = 0.06;
/** Kapakta başlık maskesi 0,45 sn'de başlar; ilk ekran öğeleri onun hemen ardından. */
const FIRST_DELAY = 0.35;

const reducedQuery = () => window.matchMedia('(prefers-reduced-motion: reduce)');

export function motionStill(root: HTMLElement) {
  return reducedQuery().matches || root.classList.contains('reduce-motion');
}

function pageShown(root: HTMLElement, container: HTMLElement) {
  return root.classList.contains('loaded') && !root.classList.contains('awk-routing') && Number(getComputedStyle(container).opacity) > 0.6;
}

/** Sayfa görünür olunca `fn`'i çağırır; iptal fonksiyonu döner. */
export function whenShown(root: HTMLElement, container: HTMLElement, fn: () => void) {
  const started = performance.now();
  let frame = 0;
  const tick = () => {
    frame = 0;
    if (pageShown(root, container) || performance.now() - started > GATE_TIMEOUT_MS) fn();
    else frame = requestAnimationFrame(tick);
  };
  tick();
  return () => cancelAnimationFrame(frame);
}

/** Öğeleri sırayla getirir (ekrandaki konumlarına göre, yukarıdan aşağı). Temizleme fonksiyonu döner. */
export function arrive(root: HTMLElement, container: HTMLElement, items: HTMLElement[]) {
  if (!items.length || motionStill(root)) return () => {};
  const vh = window.innerHeight;
  const ordered = items
    .map((el) => ({ el, rect: el.getBoundingClientRect() }))
    .sort((a, b) => a.rect.top - b.rect.top || a.rect.left - b.rect.left);
  const first = ordered.filter((o) => o.rect.top < vh).map((o) => o.el);
  const rest = ordered.filter((o) => o.rect.top >= vh).map((o) => o.el);
  gsap.set(items, HIDDEN);

  const show = (els: Element[], delay: number) =>
    gsap.to(els, {
      opacity: 1,
      y: 0,
      duration: DURATION,
      ease: EASE_OUT,
      stagger: STAGGER,
      delay,
      overwrite: true,
      onComplete: () => {
        gsap.set(els, { clearProps: 'opacity,transform' });
      },
    });

  const cancelGate = whenShown(root, container, () => {
    if (first.length) show(first, FIRST_DELAY);
  });
  const observer = new IntersectionObserver(
    (entries) => {
      const hits = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target);
      if (!hits.length) return;
      hits.forEach((el) => observer.unobserve(el));
      show(hits, 0.1);
    },
    { threshold: 0.15 },
  );
  rest.forEach((el) => observer.observe(el));

  const settle = () => {
    cancelGate();
    observer.disconnect();
    gsap.killTweensOf(items);
    gsap.set(items, { clearProps: 'opacity,transform' });
  };
  const onMotionChange = () => {
    if (motionStill(root)) settle();
  };
  const media = reducedQuery();
  document.addEventListener('awk:motion-change', onMotionChange);
  media.addEventListener('change', onMotionChange);
  return () => {
    document.removeEventListener('awk:motion-change', onMotionChange);
    media.removeEventListener('change', onMotionChange);
    settle();
  };
}
