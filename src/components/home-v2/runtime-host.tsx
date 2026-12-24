'use client';

import { useEffect, useRef } from 'react';
import { setRuntimeStrings } from './runtime/core/strings';
import { startEarlyCount, takeEarlyCount } from './runtime/intro/counter';
import { installRuntimeTracker } from './runtime-tracker';

/**
 * /v2 prototipi: taslağın runtime'ını (./runtime, DOM'u sınıf/data-* ile bulan tekil sistemler) sayfa ömrüne bağlar.
 *
 * - Başlatma bir tick ertelenir: React StrictMode (dev) efekti mount → cleanup → mount çalıştırır, runtime'ın modül düzeyi
 *   kodu ise yalnızca gerçek bir mount'ta değerlendirilmeli.
 * - Başlamadan önce `installRuntimeTracker` tarayıcı API'lerini sarar; çıkışta `shutdown()` (Lenis, ScrollTrigger, gsap)
 *   ve tracker (dinleyici, rAF/zamanlayıcı, observer, WebGL, ses) her şeyi geri alır.
 * - Runtime modülleri bir kez değerlendirilir ve kapatıldıktan sonra yeniden başlatılamaz; kapatılmış bir belgede /v2'ye
 *   istemci içi dönüş sayfayı yeniler (dev-only prototip için bilinçli, bkz. `used`).
 * - Sitenin SmoothScroll/Preloader/SnakeScroll/RevealObserver bileşenleri bu rotada kendilerini kapatır
 *   (components/home-v2/not-on-v2.tsx), runtime kendi Lenis ve yükleme ekranını kurar.
 *
 * Ses: lisansı doğrulanamayan 4 parça ve click.ogg 2026-12-21'de kaldırıldı; site müziksiz ve tık sessiz yayında.
 * Lisanslı parça bulununca runtime/chrome/player.ts → PLAYLIST ve clicker.ts → SOUND_PATH doldurulur.
 */
let used = false;

type Runtime = typeof import('./runtime/boot');

export default function RuntimeHost({ strings }: { strings: Record<string, string> }) {
  const stringsRef = useRef(strings);
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.hv2');
    if (!root) return;

    let cancelled = false;
    let started = false;
    let runtime: Runtime | null = null;
    let uninstall: (() => void) | null = null;
    const html = document.documentElement;
    const hadGtag = 'gtag' in window;
    // Sitenin reveal sistemi (globals.css) bu rotada kapalı; öğeleri gizli başlatan sınıflar taslakla çakışmasın, çıkışta geri gelir.
    const hadRevealReady = html.classList.contains('reveal-ready');
    const hadPreloading = html.classList.contains('is-preloading');

    const stop = () => {
      try {
        runtime?.shutdown();
      } finally {
        uninstall?.();
        uninstall = null;
        html.classList.remove('hv2-active');
        if (hadRevealReady) html.classList.add('reveal-ready');
        if (hadPreloading) html.classList.add('is-preloading');
        html.style.removeProperty('--scrollbar-gutter');
        html.style.removeProperty('font-size');
        document.body.style.removeProperty('overflow');
        if (!hadGtag) {
          const w = window as unknown as Record<string, unknown>;
          delete w.gtag;
          delete w.dataLayer;
        }
      }
    };

    const timer = window.setTimeout(async () => {
      if (used) {
        window.location.reload();
        return;
      }
      used = true;
      started = true;
      html.classList.add('hv2-active');
      html.classList.remove('reveal-ready', 'is-preloading');
      // Taslağın <head> betiği: dar ekranda menü kipi, ilk boyamadan önce.
      if (window.matchMedia('(max-width: 1023px)').matches) root.classList.add('menu-mode');
      setRuntimeStrings(stringsRef.current);
      // Motor inerken sayaç 000'da beklemesin; loader.ts kaldığı yerden devralır.
      startEarlyCount();
      uninstall = installRuntimeTracker();
      runtime = await import('./runtime/boot');
      if (cancelled) {
        stop();
        return;
      }
      runtime.boot();
    }, 0);

    // Site içi bağlantıya basınca sayfa siyaha kararır; yeni sayfa siyah perdeden üçgenlerle açılır.
    const onLeave = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || link.target || link.hasAttribute('download')) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      root.classList.add('is-leaving-page');
    };
    const onShow = () => root.classList.remove('is-leaving-page');
    document.addEventListener('click', onLeave);
    window.addEventListener('pageshow', onShow);

    return () => {
      cancelled = true;
      takeEarlyCount();
      document.removeEventListener('click', onLeave);
      window.removeEventListener('pageshow', onShow);
      window.clearTimeout(timer);
      if (started && runtime) stop();
    };
  }, []);

  return null;
}
