'use client';

import { useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent, type PointerEvent } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/components/navigation/intent-link';
import { usePathname } from '@/i18n/navigation';
import { useMenuColumns } from '@/components/nav-mega-menu';
import V2LanguageSwitch from './language-switch';
import { PlusIcon } from './icons';

/** Kanonik yol karşılaştırması: next-intl usePathname iç şablonu döndürür (/projects/[slug]). */
export function useIsActive() {
  const pathname = usePathname();
  return (canonical: string) => pathname === canonical || pathname.startsWith(`${canonical}/`);
}

const NAV = ['/projects', '/services', '/pricing', '/blog', '/faq', '/about', '/contact'] as const;
const LABEL: Record<(typeof NAV)[number], string> = {
  '/projects': 'projects',
  '/services': 'services',
  '/pricing': 'pricing',
  '/blog': 'blog',
  '/faq': 'faq',
  '/about': 'about',
  '/contact': 'contact',
};

interface Props {
  menuOpen: boolean;
  onOpenMenu: () => void;
  menuButtonRef: React.RefObject<HTMLButtonElement | null>;
}

/**
 * Üst başlık: solda kelime işareti, sağ üstte üst üste küçük menü (anasayfa /v2 gibi). Kaydırınca menü
 * "Menü" düğmesine toplanır (`data-nav="compact"`, kabuk yazar); mobilde yalnız düğme vardır.
 */
export default function V2Header({ menuOpen, onOpenMenu, menuButtonRef }: Props) {
  const t = useTranslations('common');
  const ts = useTranslations('v2.shell');
  const isActive = useIsActive();

  return (
    <header className="v2-header" inert={menuOpen}>
      <Link href="/" className="v2-wordmark" aria-label={ts('home')}>
        piton
      </Link>

      <nav className="v2-nav" aria-label={ts('nav')}>
        <ul className="v2-nav__list">
          {NAV.map((href) =>
            href === '/services' ? (
              <ServicesItem key={href} label={t('services')} active={['/services', '/sectors', '/solutions'].some(isActive)} />
            ) : (
              <li key={href} className="v2-nav__item">
                <Link href={href} className="v2-nav__link" aria-current={isActive(href) ? 'page' : undefined}>
                  {t(LABEL[href])}
                </Link>
              </li>
            )
          )}
        </ul>
        <V2LanguageSwitch />
      </nav>

      <button
        ref={menuButtonRef}
        type="button"
        className="v2-menu-btn"
        aria-haspopup="dialog"
        aria-expanded={menuOpen}
        aria-controls="v2-menu"
        aria-label={ts('openMenu')}
        onClick={onOpenMenu}
      >
        {ts('menu')}
      </button>
    </header>
  );
}

/**
 * "Hizmetler": bağlantı + ayrı açma düğmesi. Panel fareyle üstüne gelince, düğmeyle (klavye) ve odak içerideyken açık;
 * Escape kapatır ve odağı düğmeye geri verir. Kapalıyken `visibility: hidden` (sekme sırasına girmez).
 */
function ServicesItem({ label, active }: { label: string; active: boolean }) {
  const t = useTranslations('common');
  const ts = useTranslations('v2.shell');
  const [services, solutions] = useMenuColumns();
  const isActive = useIsActive();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef(0);
  const panelId = useId();

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // Menü kaydırınca toplanırsa panel de kapanır.
  useEffect(() => {
    if (!open) return;
    const root = toggleRef.current?.closest('.v2');
    if (!root) return;
    const mo = new MutationObserver(() => {
      if (root.getAttribute('data-nav') === 'compact') setOpen(false);
    });
    mo.observe(root, { attributes: true, attributeFilter: ['data-nav'] });
    return () => mo.disconnect();
  }, [open]);

  const onPointerEnter = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const onPointerLeave = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    closeTimer.current = window.setTimeout(() => setOpen(false), 140);
  };
  const onBlur = (e: FocusEvent<HTMLLIElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLLIElement>) => {
    if (e.key === 'Escape' && open) {
      e.stopPropagation();
      setOpen(false);
      toggleRef.current?.focus();
    }
  };
  const close = () => setOpen(false);

  return (
    <li
      className="v2-nav__item"
      data-open={open ? '' : undefined}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
    >
      <button
        ref={toggleRef}
        type="button"
        className="v2-nav__toggle"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={ts('servicesPanel')}
        onClick={() => setOpen((v) => !v)}
      >
        <PlusIcon size={10} />
      </button>
      <Link href="/services" className="v2-nav__link" data-active={active ? '' : undefined} aria-current={isActive('/services') && !isActive('/services/[slug]') ? 'page' : undefined}>
        {label}
      </Link>

      <div className="v2-svc-panel" id={panelId} data-lenis-prevent>
        <div className="v2-svc-panel__cols">
          {[services, solutions].map((col) => (
            <nav key={col.key} aria-label={col.title}>
              <Link href={col.href} className="v2-svc-panel__title" onClick={close}>
                {col.title}
              </Link>
              <ul className="v2-svc-panel__list">
                {col.items.map((item) => (
                  <li key={item.slug}>
                    <Link href={item.href} onClick={close}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="v2-svc-panel__foot">
          <Link href="/solutions" onClick={close}>
            {t('menu.allSolutions')}
          </Link>
          <Link href="/sectors" onClick={close}>
            {t('menu.allSectors')}
          </Link>
        </div>
      </div>
    </li>
  );
}
