'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { EASE_OUT } from '../runtime/core/ease';
import { arrive, motionStill, whenShown } from './arrival';

/** Sayacın süresi ve sıradaki sayının gecikmesi (sn): motorun satır girişiyle aynı ölçü (0,8 sn, 0,06 aralık). */
const COUNT_DURATION = 1.1;
const COUNT_STAGGER = 0.06;
/** Yıl çizgisi, satırın üst kenarı ekranın %92'sinden %42'sine çıkarken soldan sağa dolar. */
const LINE_FROM = 0.92;
const LINE_SPAN = 0.5;

type Counter = { el: HTMLElement; final: number; shown: boolean; tween: gsap.core.Tween | null; cancel: () => void };

/**
 * Hakkımızda sayfasının motorda karşılığı olmayan hareketleri. Aşağıdaki bölümlerin girişi motorun `data-reveal` sözlüğüyle yapılır.
 * - `[data-arrive]`: açılıştaki cümle, metin ve rakamlar sayfa açıldıktan sonra sırayla gelir (arrival.ts).
 * - `[data-count]`: rakam ekrana gelince 0'dan kendi değerine sayar; bölüm ekrandan tamamen çıkınca motorun girişleri gibi sıfırlanır.
 * - `.inner-about-year`: her yılın üst çizgisi kaydırmayla dolar (anasayfa Süreç bölümündeki ray gibi), yıllarda geriye ilerlendiğini gösterir.
 * Hareketi azalt açıkken ikisi de kapanır; sunucu HTML'i son değerleri taşır, JS gelmezse içerik eksiksizdir.
 */
export default function AboutMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.hv2');
    const container = document.querySelector<HTMLElement>('[data-barba="container"][data-barba-namespace="about"]');
    if (!root || !container) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const still = () => motionStill(root);

    /* ---------- Açılış ---------- */
    const leaveOpening = arrive(root, container, [...container.querySelectorAll<HTMLElement>('[data-arrive]')]);

    /* ---------- Sayaçlar ---------- */
    const counters: Counter[] = [...container.querySelectorAll<HTMLElement>('[data-count]')].map((el) => ({
      el,
      final: Number(el.dataset.count) || 0,
      shown: false,
      tween: null,
      cancel: () => {},
    }));
    const write = (c: Counter, v: number) => {
      const text = String(Math.round(v));
      if (c.el.textContent !== text) c.el.textContent = text;
    };
    const settle = (c: Counter) => {
      c.cancel();
      c.tween?.kill();
      c.tween = null;
      write(c, c.final);
    };
    const play = (c: Counter, delay: number) => {
      c.cancel = whenShown(root, container, () => {
        if (!c.shown) return;
        if (still()) return settle(c);
        const value = { v: 0 };
        write(c, 0);
        c.tween = gsap.to(value, {
          v: c.final,
          duration: COUNT_DURATION,
          delay,
          ease: EASE_OUT,
          onUpdate: () => write(c, value.v),
          onComplete: () => {
            c.tween = null;
          },
        });
      });
    };
    const counterObserver = new IntersectionObserver(
      (entries) => {
        let batch = 0;
        entries.forEach((entry) => {
          const c = counters.find((item) => item.el === entry.target);
          if (!c) return;
          if (entry.isIntersecting) {
            if (c.shown || still()) return;
            c.shown = true;
            play(c, 0.35 + batch++ * COUNT_STAGGER);
          } else if (entry.boundingClientRect.top > window.innerHeight || entry.boundingClientRect.bottom < 0) {
            // Ekrandan tamamen çıktı: bir sonraki gelişte yeniden sayar.
            c.shown = false;
            c.cancel();
            c.tween?.kill();
            c.tween = null;
            if (!still()) write(c, 0);
          }
        });
      },
      { threshold: 0.3 },
    );
    if (!still()) counters.forEach((c) => write(c, 0));
    counters.forEach((c) => counterObserver.observe(c.el));

    /* ---------- Yıl çizgileri ---------- */
    const years = [...container.querySelectorAll<HTMLElement>('.inner-about-year')];
    const section = container.querySelector<HTMLElement>('.inner-about-years');
    let near = false;
    let frame = 0;
    const draw = () => {
      frame = 0;
      if (!near || still()) return;
      const vh = window.innerHeight;
      const tops = years.map((row) => row.getBoundingClientRect().top);
      years.forEach((row, i) => {
        const top = tops[i];
        const p = Math.min(1, Math.max(0, (vh * LINE_FROM - top) / (vh * LINE_SPAN)));
        const value = p.toFixed(3);
        if (row.style.getPropertyValue('--p') !== value) row.style.setProperty('--p', value);
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const sectionObserver = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        schedule();
      },
      { rootMargin: '20% 0px' },
    );
    if (section) sectionObserver.observe(section);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    /* Erişilebilirlik panelinden "hareketi azalt" değişince: sayaçlar son değerine, çizgiler CSS ile gizli. */
    const onMotionChange = () => {
      if (still()) counters.forEach(settle);
      schedule();
    };
    document.addEventListener('awk:motion-change', onMotionChange);
    media.addEventListener('change', onMotionChange);

    return () => {
      counterObserver.disconnect();
      sectionObserver.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      document.removeEventListener('awk:motion-change', onMotionChange);
      media.removeEventListener('change', onMotionChange);
      cancelAnimationFrame(frame);
      leaveOpening();
      counters.forEach(settle);
      years.forEach((row) => row.style.removeProperty('--p'));
    };
  }, []);

  return null;
}
