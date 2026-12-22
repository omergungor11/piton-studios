/**
 * sections/serviceFollow — hizmet sahnesi açık satırla birlikte hareket eder: imlecin açtığı satır, yoksa kaydırmanın
 * açtığı satır. Çizim satırın ortasına kayar, rulo o hizmete döner; görünür alanın dışına hiç taşmaz.
 */
import { gsap } from "@/components/home-v2/runtime/core/lib";
import { isReducedMotion } from "@/components/home-v2/runtime/sections/reveal";

/** Sahnenin üstte başlığa, altta çerçeveye bıraktığı pay (px). */
const TOP = 96;
const BOTTOM = 72;

export function initServiceFollow() {
  const root = document.querySelector<HTMLElement>(".services");
  const aside = root?.querySelector<HTMLElement>(".services__aside");
  const scene = aside?.querySelector<HTMLElement>(".services__scenes");
  const rows = root ? [...root.querySelectorAll<HTMLElement>(".service")] : [];
  if (!root || !aside || !scene || !rows.length) return;

  let hovered = -1;
  let y: number | null = null;
  let index = 0;
  const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(Math.max(min, max), value));

  root.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "touch") hovered = rows.indexOf((event.target as Element).closest<HTMLElement>(".service")!);
  });
  root.addEventListener("pointerleave", () => (hovered = -1));

  let follow = "";
  let pos = "";
  const step = (_time: number, delta: number) => {
    const box = root.getBoundingClientRect();
    if (box.bottom < 0 || box.top > window.innerHeight || !aside.offsetWidth) return;
    const active = hovered >= 0 ? hovered : Math.max(0, rows.findIndex((row) => row.classList.contains("is-active")));
    const row = rows[active].getBoundingClientRect();
    const height = aside.offsetHeight;
    const k = isReducedMotion() ? 1 : 1 - Math.exp(-Math.min(0.05, delta / 1000) * 7);
    const goal = row.top - box.top + (row.height - height) / 2;
    const next: number = y === null ? goal : y + (goal - y) * k;
    const inView = clamp(next, TOP - box.top, window.innerHeight - BOTTOM - height - box.top);
    y = clamp(inView, 0, box.height - height);
    index += (active - index) * k;
    if (Math.abs(active - index) < 0.001) index = active;
    const nextFollow = `${y.toFixed(1)}px`;
    const nextPos = index.toFixed(4);
    if (nextFollow !== follow) aside.style.setProperty("--follow", (follow = nextFollow));
    if (nextPos !== pos) scene.style.setProperty("--pos", (pos = nextPos));
  };

  // Liste ekranda değilken ve sahnenin gizli olduğu dar ekranda her karede ölçüm yapılmaz.
  let near = false;
  let running = false;
  const sync = () => {
    const run = near && aside.offsetWidth > 0;
    if (run === running) return;
    running = run;
    if (run) gsap.ticker.add(step);
    else gsap.ticker.remove(step);
  };
  new IntersectionObserver(
    ([entry]) => {
      near = entry.isIntersecting;
      sync();
    },
    { rootMargin: "20% 0px" },
  ).observe(root);
  window.addEventListener("resize", sync, { passive: true });
}
