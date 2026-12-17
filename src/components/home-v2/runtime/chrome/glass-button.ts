/**
 * chrome/glassButton — sıvı cam düğmeler. Görünüm CSS'te (.btn-glass, home-v2-sections.css); burada yalnız ışığın
 * ve camın imlece doğru akması var: --lx/--ly parlama yeri, --la kenar ışığının açısı, --px/--py küçük çekilme.
 */
import { isReducedMotion } from "@/components/home-v2/runtime/sections/reveal";

const REST = { x: 0.2, y: 0, pull: 0 };

function attach(button: HTMLElement) {
  if (button.dataset.glassReady) return;
  button.dataset.glassReady = "true";
  const now = { ...REST };
  let goal = { ...REST };
  let raf = 0;
  let last = 0;

  const frame = (time: number) => {
    const k = 1 - Math.exp(-Math.min(0.05, (time - last) / 1000) * 9);
    last = time;
    now.x += (goal.x - now.x) * k;
    now.y += (goal.y - now.y) * k;
    now.pull += (goal.pull - now.pull) * k;
    const { style } = button;
    style.setProperty("--lx", `${(now.x * 100).toFixed(1)}%`);
    style.setProperty("--ly", `${(now.y * 100).toFixed(1)}%`);
    style.setProperty("--la", `${((now.x - 0.5) * 110).toFixed(1)}deg`);
    style.setProperty("--px", `${((now.x - 0.5) * 8 * now.pull).toFixed(2)}px`);
    style.setProperty("--py", `${((now.y - 0.5) * 6 * now.pull).toFixed(2)}px`);
    const moving = Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) + Math.abs(goal.pull - now.pull) > 0.004;
    raf = moving ? requestAnimationFrame(frame) : 0;
  };
  const to = (next: typeof goal) => {
    goal = next;
    if (raf || isReducedMotion()) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  button.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    const rect = button.getBoundingClientRect();
    to({ x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height, pull: 1 });
  });
  button.addEventListener("pointerleave", () => to({ ...REST }));
}

export function initGlassButtons() {
  document.querySelectorAll<HTMLElement>(".btn-glass").forEach(attach);
}
