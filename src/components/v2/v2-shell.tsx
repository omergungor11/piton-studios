'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { useScrollLock } from '@/components/motion/smooth-scroll';
import { v2FontClassName } from './fonts';
import V2Header from './header';
import V2Menu from './menu';
import V2FrameBar from './frame-bar';
import V2Footer from './footer';
import { onScrollFrame } from './scroll-frame';
// site-v2 stilleri: her iç sayfada bir kez yüklenir (sıra önemli: token → taban → kabuk → parçalar).
import '@/styles/v2/tokens.css';
import '@/styles/v2/base.css';
import '@/styles/v2/shell.css';
import '@/styles/v2/kit.css';

export interface V2ShellProps {
  children: ReactNode;
  /** Tam ekran deneyimler: alt çerçeve çubuğu gizlenir. */
  immersive?: boolean;
  /**
   * Dönüştürülmüş sayfa: gövde tam genişlikte `.v2-main` içinde, yüzeyleri sayfa kurar.
   * false (varsayılan) = dönüşümü bekleyen eski gövde: `.page-main` kutusu ve eski tipografi korunur.
   */
  bare?: boolean;
}

/**
 * site-v2 kabuğu (tüm iç sayfalar, page-shell.tsx üzerinden). Başlık, tam ekran menü, footer ve alt çerçeve çubuğu.
 *
 * Kaydırma döngüsü (karede bir, DOM'a doğrudan yazar):
 * - `data-top-tone` / `data-bottom-tone`: başlığın ve alt çubuğun altındaki yüzey (`[data-v2-surface="light"]`).
 * - `data-nav="compact"`: geniş ekranda üst menü kaydırınca "Menü" düğmesine toplanır.
 * - `data-at-top`: en üstte "Kaydırın" ipucu görünür.
 * - Alt çubuktaki bölüm sırası ve adı: ekranın ortasını geçen son `[data-v2-section]`.
 */
export default function V2Shell({ children, immersive = false, bare = false }: V2ShellProps) {
  const t = useTranslations('v2.shell');
  const rootRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  useScrollLock(menuOpen);
  // Lenis dokunmatik kaydırmayı yönetmez: menü açıkken belge kaydırması ayrıca kilitlenir.
  useEffect(() => {
    if (!menuOpen) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    return () => {
      html.style.overflow = prev;
    };
  }, [menuOpen]);

  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    // Bağlantıyla kapanınca odak yeni sayfaya gider; Escape / Kapat ile kapanınca açan düğmeye döner.
    requestAnimationFrame(() => {
      const active = document.activeElement;
      if (!active || active === document.body || active.closest('#v2-menu')) menuButtonRef.current?.focus({ preventScroll: true });
    });
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const frame = root.querySelector<HTMLElement>('.v2-frame');
    const num = root.querySelector<HTMLElement>('[data-v2-frame-num]');
    const label = root.querySelector<HTMLElement>('[data-v2-frame-label]');

    let lights: HTMLElement[] = [];
    let sections: HTMLElement[] = [];
    let collectRaf = 0;
    const collect = () => {
      collectRaf = 0;
      lights = Array.from(root.querySelectorAll<HTMLElement>('[data-v2-surface="light"]'));
      sections = Array.from(root.querySelectorAll<HTMLElement>('[data-v2-section]'));
    };
    collect();
    const mo = new MutationObserver(() => {
      if (!collectRaf) collectRaf = requestAnimationFrame(collect);
    });
    mo.observe(root, { childList: true, subtree: true });

    const setAttr = (name: string, value: string | null) => {
      if (root.getAttribute(name) === value) return;
      if (value === null) root.removeAttribute(name);
      else root.setAttribute(name, value);
    };
    // Soldaki işaretin ortası: koyu bölümün içindeki açık kart ancak işaretin altına giriyorsa sayılır.
    const toneAt = (y: number) => {
      const x = window.innerWidth > 1440 ? 53 : 33;
      for (const el of lights) {
        const r = el.getBoundingClientRect();
        if (r.top <= y && r.bottom >= y && r.left <= x && r.right >= x) return 'light';
      }
      return 'dark';
    };

    let current = -2;
    const update = () => {
      const vh = window.innerHeight;
      const y = window.scrollY;
      // Kelime işaretinin dikey ortası (~inset + 40px); renk, logonun çoğunun üstünde durduğu yüzeye göre seçilir.
      setAttr('data-top-tone', toneAt(60));
      setAttr('data-bottom-tone', toneAt(vh - 40));
      setAttr('data-at-top', y < 24 ? '' : null);
      setAttr('data-nav', y > Math.min(vh * 0.3, 260) ? 'compact' : 'full');

      let index = -1;
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top <= vh * 0.5) index = i;
      }
      if (index !== current) {
        current = index;
        frame?.setAttribute('data-section', index < 0 ? 'none' : 'on');
        if (index >= 0 && num && label) {
          num.textContent = String(index + 1).padStart(2, '0');
          label.textContent = sections[index].getAttribute('data-v2-section') ?? '';
        }
      }
    };

    const stop = onScrollFrame(update);
    // Kaydırma olmadan yükseklik değişince (açılan satır, SSS, filtre) çerçevenin altındaki yüzey de değişir.
    const ro = new ResizeObserver(() => {
      collect();
      update();
    });
    ro.observe(root);
    return () => {
      stop();
      ro.disconnect();
      mo.disconnect();
      cancelAnimationFrame(collectRaf);
    };
  }, []);

  return (
    <div ref={rootRef} className={`v2 ${v2FontClassName}`} data-top-tone="dark" data-bottom-tone="dark" data-nav="full" data-at-top="">
      <a className="v2-skip" href="#main">
        {t('skip')}
      </a>
      <V2Header menuOpen={menuOpen} onOpenMenu={openMenu} menuButtonRef={menuButtonRef} />
      <main id="main" tabIndex={-1} className={bare ? 'v2-main' : 'v2-legacy page-main'} inert={menuOpen}>
        {children}
      </main>
      <V2Footer inert={menuOpen} />
      {!immersive ? <V2FrameBar inert={menuOpen} /> : null}
      <V2Menu open={menuOpen} onClose={closeMenu} />
    </div>
  );
}
