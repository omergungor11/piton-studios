'use client';

import { useTranslations } from 'next-intl';
import { useLenis } from 'lenis/react';
import { MarkIcon, PhoneIcon, WhatsAppIcon } from './icons';
import { PHONE_HREF, WHATSAPP_URL } from './contact';

/**
 * Alt çerçeve çubuğu (anasayfa /v2 .frame__bottom): solda işaret (başa döner) ve o anki bölümün sırası ile adı,
 * sayfanın en üstünde "Kaydırın" ipucu; sağda WhatsApp ve telefon. Bölüm adı ve sırası `[data-v2-section]`
 * öğelerinden kabuğun kaydırma döngüsünde doğrudan DOM'a yazılır (React render'ı yok).
 */
export default function V2FrameBar({ inert }: { inert: boolean }) {
  const t = useTranslations('v2.shell');
  const lenis = useLenis();

  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (lenis && !reduce) lenis.scrollTo(0);
    else window.scrollTo(0, 0);
    document.getElementById('main')?.focus({ preventScroll: true });
  };

  return (
    <div className="v2-frame" data-section="none" inert={inert}>
      <div className="v2-frame__start">
        <button type="button" className="v2-frame__mark" onClick={toTop} aria-label={t('toTop')}>
          <MarkIcon />
        </button>
        <div className="v2-frame__status">
          <p className="v2-frame__section" aria-hidden="true">
            <span className="v2-frame__num" data-v2-frame-num></span>
            <span className="v2-frame__label" data-v2-frame-label></span>
          </p>
          <p className="v2-frame__cue" aria-hidden="true">
            <span className="v2-frame__cue-line"></span>
            {t('scroll')}
          </p>
        </div>
      </div>
      <div className="v2-frame__end">
        <a className="v2-icon-btn" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label={t('whatsapp')}>
          <WhatsAppIcon />
        </a>
        <a className="v2-icon-btn" href={PHONE_HREF} aria-label={t('phone')}>
          <PhoneIcon />
        </a>
      </div>
    </div>
  );
}
