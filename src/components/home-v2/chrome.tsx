import type { CSSProperties } from 'react';
import { getLocale, getTranslations } from 'next-intl/server';
import { Link, getPathname } from '@/i18n/navigation';
import { MARK_LARGE } from '@/lib/brand-mark';
import { SITE } from '@/lib/site';
import { PHONE_HREF, PHONE_LABEL, WHATSAPP_URL } from '@/components/v2/contact';
import { SOCIAL_ICONS } from '@/components/home-v2/inner/social-icons';

// /v2 prototipi: taslağın (piton-v2/solv) kabuk işaretlemesi. Sınıf adları, öznitelikler ve sıra taslakla aynı kalmalı:
// runtime (./runtime) her şeyi seçiciyle bulur. Davranış runtime'dadır, burada değil.

const LINKEDIN = 'https://www.linkedin.com/company/piton-studios';
const INSTAGRAM = 'https://instagram.com/pitonstudios';
const BEHANCE = 'https://www.behance.net/pitonstudios';
const FONT = { fontFamily: 'var(--hv2-outfit)' } as const;

/** Taslaktaki "piton" kelime işareti: her harf üç satırlı bir rulo (kalın / ince / kalın), harf rulosu animasyonu için. */
const WORDMARK: ReadonlyArray<readonly [string, number]> = [
  ['p', 0],
  ['i', 112],
  ['t', 164],
  ['o', 232],
  ['n', 342],
];

export async function LoadingScreen() {
  const t = await getTranslations('homeV2.loader');
  return (
    <div className="loading-screen" id="loading-screen">
      {/* hv2-active ilk boyamadan önce: kök yazı boyu sonradan değişirse sayfa kayar (CLS). runtime-host da ekler. */}
      {/* Site içinden gelindiyse sayaç ve logo gösterilmez: siyah perde doğrudan üçgenlerle açılır (runtime/intro/loader.ts). */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            "document.documentElement.classList.add('hv2-active');try{var n=performance.getEntriesByType('navigation')[0];if(document.referrer&&new URL(document.referrer).origin===location.origin&&(!n||n.type!=='reload'))document.documentElement.dataset.hv2Quick=''}catch(e){}",
        }}
      />
      <canvas className="loader__canvas" aria-hidden="true"></canvas>
      <p className="loader__count" aria-hidden="true">
        <span className="loader__count-value">000</span>
        <span>{t('label')}</span>
      </p>
      <div className="loading-screen__logo-container">
        <svg className="loading-screen__emblem" viewBox={MARK_LARGE.viewBox} role="progressbar" aria-label={t('aria')} aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}>
          <path fill="#505050" fillRule="evenodd" d={MARK_LARGE.path} />
        </svg>
      </div>
    </div>
  );
}

/** `nav`: iç sayfalar kendi bağlantılarını verir; verilmezse anasayfanın menüsü (bölüm anchor'ı değil, iç sayfalar). */
export async function Header({ homeHref, nav: pageNav }: { homeHref: string; nav?: ReadonlyArray<readonly [string, string]> }) {
  const [t, common, locale] = await Promise.all([getTranslations('homeV2.header'), getTranslations('common'), getLocale()]);
  const nav: ReadonlyArray<readonly [string, string]> = pageNav ?? [
    [getPathname({ locale, href: '/about' }), t('about')],
    [getPathname({ locale, href: '/services' }), t('services')],
    [getPathname({ locale, href: '/sectors' }), common('sectors')],
    [getPathname({ locale, href: '/pricing' }), common('pricing')],
    [getPathname({ locale, href: '/site-check' }), common('siteCheck')],
    [getPathname({ locale, href: '/projects' }), t('projects')],
    [getPathname({ locale, href: '/blog' }), t('blog')],
    [getPathname({ locale, href: '/faq' }), common('faq')],
    [getPathname({ locale, href: '/contact' }), t('contact')],
  ];
  // Projeler'in alt öğesi; iki menüde de (anasayfa ve iç sayfalar) aynı yerden gelir.
  const projectsHref = getPathname({ locale, href: '/projects' });
  return (
    <header className="header">
      <div className="header__container">
        <a href={homeHref} className="header__logo" aria-label={t('logoAria')} data-hover-say={t('logoSay')}>
          <svg className="header__logo-img header__wordmark" viewBox="0 0 450 190.6" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden="true" focusable="false">
            {WORDMARK.map(([letter, x], i) => (
              <g key={letter} className="header__wordmark-track" style={{ '--i': String(i) } as CSSProperties}>
                {[
                  [0, 700],
                  [196, 200],
                  [392, 700],
                ].map(([y, weight]) => (
                  <g key={y} transform={`translate(0 ${y})`}>
                    <text x={x} y="154" style={FONT} fontSize="170" fontWeight={weight}>
                      {letter}
                    </text>
                  </g>
                ))}
              </g>
            ))}
          </svg>
        </a>
        <nav className="header__nav" id="site-nav" aria-label={t('navAria')}>
          <ul className="header__nav-list">
            {nav.map(([href, label]) => (
              <li key={href} className="header__nav-item" data-surface-own="">
                <a href={href} className="header__nav-link" data-letter-roll="" data-cut="">{label}</a>
                {href === projectsHref ? (
                  <ul className="header__nav-sub">
                    <li>
                      <a href={getPathname({ locale, href: '/concepts' })} className="header__nav-link header__nav-link--sub" data-letter-roll="" data-cut="">{common('concepts')}</a>
                    </li>
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <a href={`mailto:${SITE.email}`} className="header__nav-email btn-white">{SITE.email}</a>
          <ul className="header__nav-social">
            <li>
              <a href={LINKEDIN} lang="en" target="_blank" rel="noopener">LinkedIn</a>
            </li>
            <li>
              <a href={INSTAGRAM} lang="en" target="_blank" rel="noopener">Instagram</a>
            </li>
          </ul>
        </nav>
        <div className="header__actions">
          <a href={`mailto:${SITE.email}`} className="header__email btn-white" data-copy-email="" data-magnetic="" data-magnetic-pull="0.35" data-magnetic-reach="220" data-magnetic-field="165" data-tooltip-title={t('bookTip')}>{SITE.email}</a>
          <button className="header__menu-toggle btn-white" aria-label={t('menuToggle')} aria-controls="site-nav" aria-expanded="false">
            <span className="header__menu-text">{t('menu')}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

function WhatsAppIcon({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
      <path d="M4 20l1.2-4.1A8.2 8.2 0 1 1 8.3 19z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M9.2 8.1c.3-.3.8-.2 1 .2l.6 1.3c.1.3.1.6-.1.8l-.5.6c.6 1.1 1.5 2 2.7 2.6l.6-.6c.2-.2.5-.3.8-.1l1.3.6c.4.2.5.7.2 1-.6.8-1.5 1.1-2.4.8-2.3-.7-4.2-2.6-4.9-4.8-.3-.9 0-1.8.7-2.4z" fill="currentColor" />
    </svg>
  );
}

export async function FrameBottom() {
  const t = await getTranslations('homeV2.frame');
  const wa = await getTranslations('homeV2.wa.default');
  return (
    <div className="frame__bottom">
      <div className="frame__start">
        <a href="#" className="page-emblem" aria-label={t('toTop')} data-tooltip-title={t('toTop')}>
          <span className="page-emblem__marks" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="page-emblem__mark--brand" src="/v2/icons/mark-white.svg" alt="" width={42} height={42} />
            {' '}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="page-emblem__mark--founder" src="/v2/icons/star-white.svg" alt="" width={42} height={42} />
          </span>
        </a>
        <div className="frame__section" aria-hidden="true" hidden>
          <span className="frame__section-number" hidden></span>
          <span className="frame__section-label"></span>
        </div>
      </div>
      <div className="frame__end">
        {/* Konu ve hazır mesaj ekrandaki bölümden gelir: runtime/chrome/section-whatsapp.ts */}
        <a
          href={`${WHATSAPP_URL}?text=${encodeURIComponent(wa('message'))}`}
          className="frame__wa"
          target="_blank"
          rel="noopener"
          data-message={wa('message')}
          aria-label={`WhatsApp: ${wa('topic')}`}
        >
          <span className="frame__wa-topic" aria-hidden="true">
            <span>{wa('topic')}</span>
          </span>
          <WhatsAppIcon size={30} />
        </a>
        <div className="frame__player"></div>
        <div className="page-tools"></div>
      </div>
    </div>
  );
}

export async function Footer() {
  const t = await getTranslations('homeV2.footer');
  const wa = await getTranslations('homeV2.wa.default');
  const common = await getTranslations('common');
  return (
    <footer className="footer" id="footer" data-autoscroll-stop="3" data-autoscroll-ease="flow" role="contentinfo" data-reveal-line="0.3">
      <div className="footer__content">
        <div className="footer__row">
          <div className="footer__middle">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/v2/icons/mark-large-white.svg" alt={t('emblemAlt')} width={96} height={96} />
          </div>
        </div>
        <div className="footer__contact">
          <button type="button" className="footer__email" data-reveal="triangles" data-triangle-button="" data-email={SITE.email} data-tooltip-title={t('copyTip')} aria-label={t('copyAria', { email: SITE.email })}>{SITE.email}</button>
          <div className="footer__contact-status">
            <span className="footer__copied" aria-live="polite"></span>
          </div>
          <div className="footer__actions" data-reveal="fade">
            <a href={`${WHATSAPP_URL}?text=${encodeURIComponent(wa('message'))}`} className="btn-white btn-glass" target="_blank" rel="noopener">
              <WhatsAppIcon size={26} />
              WhatsApp
            </a>
            <a href={PHONE_HREF} className="btn-white btn-glass" aria-label={`${t('call')}: ${PHONE_LABEL}`} data-tooltip-title={PHONE_LABEL}>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M5 4h3.6l1.7 4.4-2.2 1.6a12 12 0 0 0 5.9 5.9l1.6-2.2 4.4 1.7V19a2 2 0 0 1-2.2 2A16.2 16.2 0 0 1 3 6.2A2 2 0 0 1 5 4z" />
              </svg>
              {t('call')}
            </a>
          </div>
        </div>
        <p className="footer__tagline">{t('tagline')}</p>
        <div className="footer__meta">
          <ul className="footer__social-links" data-reveal="fade">
            <li>
              <a href={LINKEDIN} lang="en" target="_blank" rel="noopener" aria-label="LinkedIn" data-tooltip-title="LinkedIn"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true" focusable="false"><path d={SOCIAL_ICONS.LinkedIn} /></svg></a>
            </li>
            <li>
              <a href={INSTAGRAM} lang="en" target="_blank" rel="noopener" aria-label="Instagram" data-tooltip-title="Instagram"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true" focusable="false"><path d={SOCIAL_ICONS.Instagram} /></svg></a>
            </li>
            <li>
              <a href={BEHANCE} lang="en" target="_blank" rel="noopener" aria-label="Behance" data-tooltip-title="Behance"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true" focusable="false"><path d={SOCIAL_ICONS.Behance} /></svg></a>
            </li>
          </ul>
          <ul className="footer__quick-links" data-reveal="fade">
            <li>
              <Link href="/sectors" className="footer__link">{common('sectors')}</Link>
            </li>
            <li>
              <Link href="/concepts" className="footer__link">{common('concepts')}</Link>
            </li>
            <li>
              <Link href="/pricing" className="footer__link">{common('pricing')}</Link>
            </li>
            <li>
              <Link href="/site-check" className="footer__link">{common('siteCheck')}</Link>
            </li>
            <li>
              <Link href="/faq" className="footer__link">{common('faq')}</Link>
            </li>
            <li>
              <Link href="/terms" className="footer__link">{common('terms')}</Link>
            </li>
            <li>
              <Link href="/privacy" className="footer__link">{common('privacy')}</Link>
            </li>
            <li>
              <Link href="/cookies" className="footer__link">{common('cookies')}</Link>
            </li>
            <li>
              <span className="footer__link">
                {'© '}
                <span className="footer__year">{new Date().getFullYear()}</span>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
