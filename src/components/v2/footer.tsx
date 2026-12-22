'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/components/navigation/intent-link';
import { PARTNERS } from '@/components/partner-badges';
import { LEGAL_READY } from '@/lib/legal';
import { SITE } from '@/lib/site';
import { SOCIAL_LINKS } from './contact';

/** site-footer.tsx ile aynı bağlantılar (eski anasayfa o dosyayı kullanmaya devam eder). */
const FOOTER_LINKS = [
  { href: '/', key: 'home' },
  { href: '/projects', key: 'projects' },
  { href: '/services', key: 'services' },
  { href: '/pricing', key: 'pricing' },
  { href: '/sectors', key: 'sectors' },
  { href: '/blog', key: 'blog' },
  { href: '/faq', key: 'faq' },
  { href: '/about', key: 'about' },
  { href: '/contact', key: 'contact' },
] as const;

/**
 * Footer (anasayfa /v2 dili): büyük e-posta, kısa tanım, sayfa bağlantıları, sosyal hesaplar ve hukuki satır.
 * Hukuki bağlantılar yalnız LEGAL_READY iken (ad + adres dolu) görünür.
 */
export default function V2Footer({ inert }: { inert: boolean }) {
  const t = useTranslations('common');
  const tf = useTranslations('v2.footer');

  return (
    <footer className="v2-footer" data-v2-surface="dark" inert={inert}>
      <a className="v2-footer__email" href={`mailto:${SITE.email}`} aria-label={`${tf('email')}: ${SITE.email}`}>
        {SITE.email}
      </a>
      <p className="v2-footer__tagline">{tf('tagline')}</p>

      <nav aria-label={tf('pages')}>
        <ul className="v2-footer__nav">
          {FOOTER_LINKS.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{t(item.key)}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="v2-footer__row">
        <ul aria-label={tf('social')}>
          {SOCIAL_LINKS.map((s) => (
            <li key={s.href}>
              <a href={s.href} lang="en" target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <span>{t('copyright')}</span>
        {LEGAL_READY ? (
          <nav aria-label={tf('legal')}>
            <ul>
              <li>
                <Link href="/privacy">{t('privacy')}</Link>
              </li>
              <li>
                <Link href="/cookies">{t('cookies')}</Link>
              </li>
              <li>
                <Link href="/terms">{t('terms')}</Link>
              </li>
            </ul>
          </nav>
        ) : null}
      </div>
      <p className="v2-footer__partners">{PARTNERS.map((p) => p.name).join(' · ')}</p>
    </footer>
  );
}
