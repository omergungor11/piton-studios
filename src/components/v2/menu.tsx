'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/components/navigation/intent-link';
import { useMenuColumns } from '@/components/nav-mega-menu';
import { SITE } from '@/lib/site';
import V2LanguageSwitch from './language-switch';
import { useIsActive } from './header';
import { PhoneIcon, PlusIcon, WhatsAppIcon } from './icons';
import { PHONE_HREF, WHATSAPP_URL } from './contact';

/** Menü sırası eski mobil menüyle aynı: Hizmetler, Projeler, Fiyatlar, Çözümler, Sektörler, Blog, SSS, Hakkında, İletişim. */
const PRIMARY = [
  ['/services', 'services'],
  ['/projects', 'projects'],
  ['/pricing', 'pricing'],
  ['/solutions', 'menu.solutions'],
  ['/sectors', 'sectors'],
  ['/blog', 'blog'],
  ['/faq', 'faq'],
  ['/about', 'about'],
  ['/contact', 'contact'],
] as const;

interface Props {
  open: boolean;
  onClose: () => void;
}

/**
 * Tam ekran menü (mobilde tek menü, geniş ekranda kaydırınca). Açıkken kabuğun geri kalanı `inert`,
 * Escape kapatır, odak kapanınca açan düğmeye döner (kabuk yönetir). Geniş ekranda hizmet ve çözüm listeleri
 * sağ sütunda açık; dar ekranda native `<details>` akordeon.
 */
export default function V2Menu({ open, onClose }: Props) {
  const t = useTranslations('common');
  const ts = useTranslations('v2.shell');
  const columns = useMenuColumns();
  const isActive = useIsActive();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <div
      id="v2-menu"
      className="v2-menu"
      role="dialog"
      aria-modal="true"
      aria-label={ts('nav')}
      data-open={open ? '' : undefined}
      data-lenis-prevent
    >
      <div className="v2-menu__top">
        <Link href="/" className="v2-wordmark" aria-label={ts('home')} onClick={onClose}>
          piton
        </Link>
        <button ref={closeRef} type="button" className="v2-menu__close" onClick={onClose} aria-label={ts('closeMenu')}>
          {ts('closeMenu')}
        </button>
      </div>

      <div className="v2-menu__body">
        <nav aria-label={ts('nav')}>
          <ul className="v2-menu__primary">
            {PRIMARY.map(([href, key], i) => (
              <li key={href} className="v2-menu__item" style={{ '--i': i } as CSSProperties}>
                <Link href={href} onClick={onClose} aria-current={isActive(href) ? 'page' : undefined} prefetch={false}>
                  {t(key)}
                </Link>
              </li>
            ))}
          </ul>

          <div className="v2-menu__details v2-menu__item" style={{ '--i': PRIMARY.length } as CSSProperties}>
            {columns.map((col) => (
              <details key={col.key}>
                <summary>
                  {col.title}
                  <PlusIcon size={14} />
                </summary>
                <ul className="v2-menu__links">
                  <li>
                    <Link href={col.href} onClick={onClose} prefetch={false}>
                      {t('menu.viewAll')}
                    </Link>
                  </li>
                  {col.items.map((item) => (
                    <li key={item.slug}>
                      <Link href={item.href} onClick={onClose} prefetch={false}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </nav>

        <div className="v2-menu__groups v2-menu__item" style={{ '--i': 3 } as CSSProperties}>
          {columns.map((col) => (
            <nav key={col.key} aria-label={col.title}>
              <Link href={col.href} className="v2-menu__group-title" onClick={onClose} prefetch={false}>
                {col.title}
              </Link>
              <ul className="v2-menu__links">
                {col.items.map((item) => (
                  <li key={item.slug}>
                    <Link href={item.href} onClick={onClose} prefetch={false}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="v2-menu__bottom v2-menu__item" style={{ '--i': PRIMARY.length + 1 } as CSSProperties}>
        <a className="v2-menu__email" href={`mailto:${SITE.email}`}>
          {SITE.email}
        </a>
        <div className="v2-menu__actions">
          <a className="v2-icon-btn" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label={ts('whatsapp')}>
            <WhatsAppIcon />
          </a>
          <a className="v2-icon-btn" href={PHONE_HREF} aria-label={ts('phone')}>
            <PhoneIcon />
          </a>
          <V2LanguageSwitch />
        </div>
      </div>
    </div>
  );
}
