/**
 * chrome/sectionWhatsapp — alt çerçevedeki WhatsApp düğmesi. Konusu ve hazır mesajı ekranın ortasındaki `[data-wa]`
 * öğesinden gelir (bölüm, hizmet satırı, proje paneli); yazı, bölüm etiketiyle aynı satır geçişiyle değişir.
 */
import { qsaCached, scheduleFrameJob } from "@/components/home-v2/runtime/core/dom";
import { createLineSwap } from "@/components/home-v2/runtime/sections/services";

export function initSectionWhatsapp() {
  const link = document.querySelector<HTMLAnchorElement>(".frame__wa");
  const topic = link?.querySelector<HTMLElement>(".frame__wa-topic");
  const text = topic?.querySelector<HTMLElement>("span");
  if (!link || !topic || !text) return;
  const base = link.href.split("?")[0];
  const fallback = { topic: text.textContent || "", message: link.dataset.message || "" };
  const swap = createLineSwap(topic, [text]);
  let shown = "";

  const measure = (immediate = false) => {
    const mid = window.innerHeight / 2;
    let current: HTMLElement | null = null;
    let outside: HTMLElement | null = null;
    for (const el of qsaCached("[data-wa]")) {
      // Ekranda olmayan bölümün satırları ve panelleri ölçülmez.
      if (outside?.contains(el)) continue;
      const rect = el.getBoundingClientRect();
      if (rect.height && rect.top <= mid && rect.bottom > 0) current = el;
      else if (rect.height) outside = el;
    }
    const data = current?.dataset;
    const label = data?.wa || fallback.topic;
    const message = data?.waMessage || fallback.message;
    if (label + message === shown) return;
    return () => {
      shown = label + message;
      link.href = `${base}?text=${encodeURIComponent(message)}`;
      link.setAttribute("aria-label", `WhatsApp: ${label}`);
      swap.update(label, true, () => (text.textContent = label), immediate);
    };
  };
  const job = () => measure();
  const schedule = () => scheduleFrameJob(job);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  measure(true)?.();
}
