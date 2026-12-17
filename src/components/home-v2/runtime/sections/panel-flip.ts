/**
 * sections/panelFlip — proje panelinin arka yüzü. Panel `--flip` ile kendi ekseninde döner; WebGL yüzeyi panelin
 * matrisini her karede okuduğu için onunla birlikte döner. 90°'de yüzler değişir, arka yüz aynalanmaz.
 */
import { gsap } from "@/components/home-v2/runtime/core/lib";
import { isReducedMotion } from "@/components/home-v2/runtime/sections/reveal";

export function initPanelFlips() {
  document.querySelectorAll<HTMLElement>(".product-panel").forEach((panel) => {
    const back = panel.querySelector<HTMLElement>(".product-panel__back");
    const open = panel.querySelector<HTMLButtonElement>("[data-flip='open']");
    const close = panel.querySelector<HTMLButtonElement>("[data-flip='close']");
    if (!back || !open || !close || panel.dataset.flipReady) return;
    panel.dataset.flipReady = "true";
    const turn = { angle: 0 };
    let flipped = false;

    const show = (side: boolean) => {
      panel.classList.toggle("is-back", side);
      back.inert = !side;
      panel.querySelectorAll<HTMLElement>(":scope > .product-panel__head, :scope > .product-panel__body").forEach((el) => (el.inert = side));
      open.setAttribute("aria-expanded", String(side));
    };
    const flip = (to: boolean) => {
      if (to === flipped) return;
      flipped = to;
      gsap.killTweensOf(turn);
      const finish = () => (to ? close : open).focus({ preventScroll: true });
      if (isReducedMotion()) {
        show(to);
        finish();
        return;
      }
      const write = () => panel.style.setProperty("--flip", `${turn.angle.toFixed(2)}deg`);
      const dir = to ? 1 : -1;
      panel.classList.add("is-turning");
      gsap
        .timeline()
        .to(turn, { angle: 90 * dir, duration: 0.32, ease: "power2.in", onUpdate: write })
        .add(() => {
          show(to);
          turn.angle = -90 * dir;
          write();
        })
        .to(turn, {
          angle: 0,
          duration: 0.62,
          ease: "power3.out",
          onUpdate: write,
          onComplete: () => {
            panel.classList.remove("is-turning");
            finish();
          },
        });
    };
    open.addEventListener("click", () => flip(true));
    close.addEventListener("click", () => flip(false));
    back.addEventListener("keydown", (event) => event.key === "Escape" && flip(false));
  });
}
